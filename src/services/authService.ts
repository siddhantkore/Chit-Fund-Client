import { apiClient } from '@/lib/apiClient'
import { setBasicAuthCredentials, clearBasicAuthCredentials } from '@/lib/authCredentials'
import type { CreateUserDTO, UserDTO } from '@/types/user'
import type { ApiError } from '@/lib/apiError'

export type AuthResult = {
  user: UserDTO
}

export async function login(username: string, password: string): Promise<AuthResult> {
  // Set credentials optimistically; if verification fails they will be cleared.
  setBasicAuthCredentials(username, password)

  try {
    const response = await apiClient.get<UserDTO>(`/chit/user/username/${encodeURIComponent(username)}`)
    return { user: response.data }
  } catch (error) {
    clearBasicAuthCredentials()
    // Re-throw normalized error from apiClient interceptor so UI can show proper message.
    throw error as ApiError
  }
}

export async function register(payload: CreateUserDTO): Promise<AuthResult> {
  try {
    const response = await apiClient.post<UserDTO>('/chit/user/register', payload)
    // After a successful registration we treat it as an authenticated session using the same password.
    setBasicAuthCredentials(payload.username, payload.password)
    return { user: response.data }
  } catch (error) {
    throw error as ApiError
  }
}

export function logout() {
  clearBasicAuthCredentials()
}


