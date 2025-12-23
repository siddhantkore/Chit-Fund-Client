import { apiClient } from '@/lib/apiClient'
import type { ChitGroupDTO, CreateChitGroupDTO, ChitGroupStatus } from '@/types/chitGroup'
import type { ApiError } from '@/lib/apiError'

export async function getAllChitGroups(): Promise<ChitGroupDTO[]> {
  const response = await apiClient.get<ChitGroupDTO[]>('/chit/chit/all')
  return response.data
}

export async function getChitGroupById(groupId: number): Promise<ChitGroupDTO> {
  const response = await apiClient.get<ChitGroupDTO>(`/chit/chit/${groupId}`)
  return response.data
}

export async function getChitGroupByCode(groupCode: string): Promise<ChitGroupDTO> {
  const response = await apiClient.get<ChitGroupDTO>(`/chit/chit/code/${encodeURIComponent(groupCode)}`)
  return response.data
}

export async function searchChitGroupsByName(name: string): Promise<ChitGroupDTO[]> {
  const response = await apiClient.get<ChitGroupDTO[]>('/chit/chit/search', {
    params: { name },
  })
  return response.data
}

export async function getChitGroupsByStatus(status: ChitGroupStatus): Promise<ChitGroupDTO[]> {
  const response = await apiClient.get<ChitGroupDTO[]>(`/chit/chit/status/${status}`)
  return response.data
}

export async function createChitGroup(payload: CreateChitGroupDTO): Promise<ChitGroupDTO> {
  const response = await apiClient.post<ChitGroupDTO>('/chit/chit/', payload)
  return response.data
}

export async function updateChitGroup(groupId: number, payload: CreateChitGroupDTO): Promise<ChitGroupDTO> {
  const response = await apiClient.put<ChitGroupDTO>(`/chit/chit/${groupId}`, payload)
  return response.data
}

export async function updateChitGroupStatus(groupId: number, status: ChitGroupStatus): Promise<ChitGroupDTO> {
  const response = await apiClient.put<ChitGroupDTO>(`/chit/chit/${groupId}/status`, null, {
    params: { status },
  })
  return response.data
}

export async function deleteChitGroup(groupId: number): Promise<void> {
  await apiClient.delete(`/chit/chit/${groupId}`)
}

export type { ApiError }

