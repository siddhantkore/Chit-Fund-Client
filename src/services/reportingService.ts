import { apiClient } from '@/lib/apiClient'
import type { GroupFinancialSummaryDTO, MemberGroupFinancialSummaryDTO } from '@/types/reporting'
import type { ApiError } from '@/lib/apiError'

export async function getGroupSummary(groupId: number): Promise<GroupFinancialSummaryDTO> {
  const response = await apiClient.get<GroupFinancialSummaryDTO>(`/chit/report/group/${groupId}`)
  return response.data
}

export async function getMemberGroupSummaries(userId: number): Promise<MemberGroupFinancialSummaryDTO[]> {
  const response = await apiClient.get<MemberGroupFinancialSummaryDTO[]>(`/chit/report/user/${userId}`)
  return response.data
}

export type { ApiError }

