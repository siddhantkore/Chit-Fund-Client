import { apiClient } from '@/lib/apiClient'
import type { MembershipDTO, UserStatus } from '@/types/membership'
import type { ApiError } from '@/lib/apiError'

export async function getGroupMembers(groupId: number): Promise<MembershipDTO[]> {
  const response = await apiClient.get<MembershipDTO[]>(`/chit/chit/${groupId}/members/`)
  return response.data
}

export async function addMemberToGroup(groupId: number, userId: number): Promise<MembershipDTO> {
  const response = await apiClient.post<MembershipDTO>(`/chit/chit/${groupId}/members/${userId}`)
  return response.data
}

export async function removeMemberFromGroup(groupId: number, userId: number): Promise<void> {
  await apiClient.delete(`/chit/chit/${groupId}/members/${userId}`)
}

export async function updateMembershipStatus(
  groupId: number,
  userId: number,
  status: UserStatus
): Promise<MembershipDTO> {
  const response = await apiClient.put<MembershipDTO>(`/chit/chit/${groupId}/members/${userId}/status`, null, {
    params: { status },
  })
  return response.data
}

export async function getUserMemberships(userId: number): Promise<MembershipDTO[]> {
  const response = await apiClient.get<MembershipDTO[]>(`/chit/membership/user/${userId}`)
  return response.data
}

export type { ApiError }

