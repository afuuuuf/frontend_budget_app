import axios from "axios";
import { tokenStorage } from "@/libs/tokenStorage";
import { API_PATHS, AUTH_LOGOUT_EVENT } from "@/constants/api";

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { "Content-Type": "application/json" },
});

apiClient.interceptors.request.use((config) => {
  const token = tokenStorage.get();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// These answer 401 for bad credentials or a dead refresh token, not an expired access token,
// so a 401 here is shown to the user instead of triggering a refresh.
const CREDENTIAL_URLS = [API_PATHS.login, API_PATHS.register, API_PATHS.refresh];

// One refresh at a time: requests that fail together wait for the same refresh.
let refreshPromise = null;

async function refreshAccessToken() {
  const refreshToken = tokenStorage.getRefresh();
  if (!refreshToken) throw new Error("No refresh token");

  // Plain axios, so this call skips the interceptors (and can't loop).
  const { data } = await axios.post(
    API_PATHS.refresh,
    { refresh_token: refreshToken },
    { baseURL: apiClient.defaults.baseURL },
  );
  tokenStorage.set(data.access_token);
  if (data.refresh_token) tokenStorage.setRefresh(data.refresh_token);
  return data.access_token;
}

function endSession() {
  tokenStorage.clear();
  window.dispatchEvent(new Event(AUTH_LOGOUT_EVENT));
}

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const { config, response } = error;
    const url = config?.url ?? "";

    if (response?.status !== 401 || !config || CREDENTIAL_URLS.includes(url)) {
      return Promise.reject(error);
    }

    // Already retried once with a fresh token and still rejected: the session is over.
    if (config._retried) {
      endSession();
      return Promise.reject(error);
    }
    config._retried = true;

    try {
      refreshPromise ??= refreshAccessToken().finally(() => {
        refreshPromise = null;
      });
      const token = await refreshPromise;
      config.headers.Authorization = `Bearer ${token}`;
      return apiClient(config);
    } catch {
      endSession();
      return Promise.reject(error);
    }
  },
);
