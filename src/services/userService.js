import { apiClient } from "@/libs/apiClient";
import { API_PATHS } from "@/constants/api";
import { setActiveCurrency } from "@/utils/moneyUtil";

export function toUserInfo(raw) {
  return {
    id: raw.id,
    email: raw.email,
    username: raw.username,
    firstName: raw.first_name,
    lastName: raw.last_name,
    currency: raw.currency,
  };
}

export const userService = {
  async getUserInfo() {
    const { data } = await apiClient.get(API_PATHS.userInfo);
    const info = toUserInfo(data);
    setActiveCurrency(info.currency);
    return info;
  },
};
