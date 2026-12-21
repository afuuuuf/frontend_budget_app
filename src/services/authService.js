import { apiClient } from '@/libs/apiClient'
import { API_PATHS } from '@/constants/api'

export const authService = {
  // Body { email, password }; answers { access_token, refresh_token, token_type }.
  async login({ email, password }) {
    const { data } = await apiClient.post(API_PATHS.login, { email, password })
    return data
  },

  // The API reads snake_case and rejects unknown fields, so only these six keys go out.
  async register({ email, password, username, firstName, lastName, currency }) {
    const { data } = await apiClient.post(API_PATHS.register, {
      email,
      password,
      username,
      first_name: firstName,
      last_name: lastName,
      currency,
    })
    return data
  },
}
