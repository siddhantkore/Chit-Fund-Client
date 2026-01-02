import { apiClient } from '@/lib/apiClient'
import type { FundsDTO } from '@/types/fund'
import type { ApiError } from '@/lib/apiError'

export async function getAllFunds(): Promise<FundsDTO[]> {
  const response = await apiClient.get<FundsDTO[]>('/chit/funds/all')
  return response.data
}

export async function getFundById(fundId: number): Promise<FundsDTO> {
  const response = await apiClient.get<FundsDTO>(`/chit/funds/${fundId}`)
  return response.data
}

export async function getFundByGroup(groupId: number): Promise<FundsDTO> {
  const response = await apiClient.get<FundsDTO>(`/chit/funds/group/${groupId}`)
  return response.data
}

export async function updateFundAmount(fundId: number, amount: number): Promise<FundsDTO> {
  const response = await apiClient.put<FundsDTO>(`/chit/funds/${fundId}/amount`, null, {
    params: { amount },
  })
  return response.data
}

export async function updateFundInterestRate(fundId: number, interestRate: number): Promise<FundsDTO> {
  const response = await apiClient.put<FundsDTO>(`/chit/funds/${fundId}/interest-rate`, null, {
    params: { interestRate },
  })
  return response.data
}

export type { ApiError }

