import { apiClient } from '@/lib/apiClient'
import type { GroupChatMessageDTO } from '@/types/chat'
import type { ApiError } from '@/lib/apiError'

export async function getMessagesForGroup(groupId: number): Promise<GroupChatMessageDTO[]> {
  const response = await apiClient.get<GroupChatMessageDTO[]>(`/chit/chat/group/${groupId}/messages`)
  return response.data
}

export async function getRecentMessages(groupId: number, lastMessageId?: number): Promise<GroupChatMessageDTO[]> {
  const params = lastMessageId ? { lastMessageId } : {}
  const response = await apiClient.get<GroupChatMessageDTO[]>(`/chit/chat/group/${groupId}/messages/recent`, {
    params,
  })
  return response.data
}

export async function sendMessage(groupId: number, senderId: number, content: string): Promise<GroupChatMessageDTO> {
  const response = await apiClient.post<GroupChatMessageDTO>(
    `/chit/chat/group/${groupId}/send`,
    { content },
    {
      params: { senderId },
    }
  )
  return response.data
}

export type { ApiError }

