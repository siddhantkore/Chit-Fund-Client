import { apiClient } from '@/lib/apiClient'
import type {
  NotificationConfigDTO,
  CreateNotificationConfigDTO,
  NotificationResponseDTO,
} from '@/types/notification'
import type { ApiError } from '@/lib/apiError'

export async function createNotificationConfig(
  payload: CreateNotificationConfigDTO
): Promise<NotificationConfigDTO> {
  const response = await apiClient.post<NotificationConfigDTO>('/chit/notifications/config', payload)
  return response.data
}

export async function getNotificationConfigsByGroup(groupId: number): Promise<NotificationConfigDTO[]> {
  const response = await apiClient.get<NotificationConfigDTO[]>(`/chit/notifications/config/group/${groupId}`)
  return response.data
}

export async function updateNotificationConfig(
  configId: number,
  payload: CreateNotificationConfigDTO
): Promise<NotificationConfigDTO> {
  const response = await apiClient.put<NotificationConfigDTO>(`/chit/notifications/config/${configId}`, payload)
  return response.data
}

export async function getNotificationsByUser(userId: number): Promise<NotificationResponseDTO[]> {
  const response = await apiClient.get<NotificationResponseDTO[]>(`/chit/notifications/user/${userId}`)
  return response.data
}

export async function getUnreadNotificationsByUser(userId: number): Promise<NotificationResponseDTO[]> {
  const response = await apiClient.get<NotificationResponseDTO[]>(`/chit/notifications/user/${userId}/unread`)
  return response.data
}

export async function getUnreadCount(userId: number): Promise<number> {
  const response = await apiClient.get<number>(`/chit/notifications/user/${userId}/unread/count`)
  return response.data
}

export async function markNotificationAsRead(notificationId: number): Promise<NotificationResponseDTO> {
  const response = await apiClient.put<NotificationResponseDTO>(`/chit/notifications/${notificationId}/read`)
  return response.data
}

export type { ApiError }

