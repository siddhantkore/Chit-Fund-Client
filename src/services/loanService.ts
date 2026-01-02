import { apiClient } from '@/lib/apiClient'
import type { MemberLoanResponseDTO, MemberLoanSummaryDTO } from '@/types/loan'
import type { ApiError } from '@/lib/apiError'

export async function getAllLoansByGroup(groupId: number): Promise<MemberLoanResponseDTO[]> {
  const response = await apiClient.get<MemberLoanResponseDTO[]>(`/chit/loan/group/${groupId}`)
  return response.data
}

export async function getAllLoansByUser(userId: number): Promise<MemberLoanSummaryDTO[]> {
  const response = await apiClient.get<MemberLoanSummaryDTO[]>(`/chit/loan/user/${userId}`)
  return response.data
}

export async function getCurrentPayable(userId: number, groupId: number): Promise<number> {
  const response = await apiClient.get<number>(`/chit/loan/user/${userId}/group/${groupId}/payable`)
  return response.data
}

export async function getLoanByUserAndGroup(userId: number, groupId: number): Promise<MemberLoanResponseDTO> {
  const response = await apiClient.get<MemberLoanResponseDTO>(`/chit/loan/user/${userId}/group/${groupId}`)
  return response.data
}

export type { ApiError }

