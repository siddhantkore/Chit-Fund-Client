import { apiClient } from '@/lib/apiClient'
import type { UserDTO, CreateUserDTO, UpdateUserDTO, ChangePasswordDTO } from '@/types/user'
import type { ApiError } from '@/lib/apiError'

export async function getAllUsers(): Promise<UserDTO[]> {
  const response = await apiClient.get<UserDTO[]>('/chit/user/all')
  return response.data
}

export async function getUserById(userId: number): Promise<UserDTO> {
  const response = await apiClient.get<UserDTO>(`/chit/user/${userId}`)
  return response.data
}

export async function getUserByUsername(username: string): Promise<UserDTO> {
  const response = await apiClient.get<UserDTO>(`/chit/user/username/${encodeURIComponent(username)}`)
  return response.data
}

export async function createUser(payload: CreateUserDTO): Promise<UserDTO> {
  const response = await apiClient.post<UserDTO>('/chit/user/register', payload)
  return response.data
}

export async function updateUser(userId: number, payload: UpdateUserDTO): Promise<UserDTO> {
  const response = await apiClient.put<UserDTO>(`/chit/user/${userId}`, payload)
  return response.data
}

export async function changePassword(userId: number, payload: ChangePasswordDTO): Promise<void> {
  await apiClient.put(`/chit/user/${userId}/change-password`, payload)
}

export async function deleteUser(userId: number): Promise<void> {
  await apiClient.delete(`/chit/user/${userId}`)
}

export type { ApiError }

