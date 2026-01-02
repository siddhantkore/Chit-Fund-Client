import { apiClient } from '@/lib/apiClient'
import type { LedgerDTO } from '@/types/ledger'
import type { ApiError } from '@/lib/apiError'

export async function getAllLedgerRecords(): Promise<LedgerDTO[]> {
  const response = await apiClient.get<LedgerDTO[]>('/chit/ledger/all')
  return response.data
}

export async function getLedgerById(ledgerId: number): Promise<LedgerDTO> {
  const response = await apiClient.get<LedgerDTO>(`/chit/ledger/${ledgerId}`)
  return response.data
}

export async function getLedgerByGroup(groupId: number): Promise<LedgerDTO[]> {
  const response = await apiClient.get<LedgerDTO[]>(`/chit/ledger/group/${groupId}`)
  return response.data
}

export async function getLedgerByUser(userId: number): Promise<LedgerDTO[]> {
  const response = await apiClient.get<LedgerDTO[]>(`/chit/ledger/user/${userId}`)
  return response.data
}

export async function getLedgerByUserAndGroup(userId: number, groupId: number): Promise<LedgerDTO[]> {
  const response = await apiClient.get<LedgerDTO[]>(`/chit/ledger/user/${userId}/group/${groupId}`)
  return response.data
}

// Note: PDF endpoint returns 501 Not Implemented, so we don't expose it in the UI
// but handle gracefully if someone tries to access it

export type { ApiError }

