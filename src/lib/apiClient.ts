import axios from 'axios'
import { API_BASE_URL } from '@/config/api'
import { getBasicAuthHeader } from '@/lib/authCredentials'
import { normalizeApiError } from '@/lib/apiError'

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
})

apiClient.interceptors.request.use((config) => {
  const authHeader = getBasicAuthHeader()
  if (authHeader) {
    // Attach HTTP Basic auth header for all protected endpoints.
    // Public endpoints like POST /api/chit/user/register will simply be called
    // before credentials are set.
    config.headers = {
      ...config.headers,
      Authorization: authHeader,
    }
  }
  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(normalizeApiError(error))
)


