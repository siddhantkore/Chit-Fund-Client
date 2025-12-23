import { apiClient } from '@/lib/apiClient'
import type { AuctionDTO, CreateAuctionDTO } from '@/types/auction'
import type { ApiError } from '@/lib/apiError'

export async function getAuctionById(auctionId: number): Promise<AuctionDTO> {
  const response = await apiClient.get<AuctionDTO>(`/chit/auction/${auctionId}`)
  return response.data
}

export async function getAuctionsByGroup(groupId: number): Promise<AuctionDTO[]> {
  const response = await apiClient.get<AuctionDTO[]>(`/chit/auction/group/${groupId}`)
  return response.data
}

export async function getAuctionsByWinner(userId: number): Promise<AuctionDTO[]> {
  const response = await apiClient.get<AuctionDTO[]>(`/chit/auction/winner/${userId}`)
  return response.data
}

export async function createAuction(payload: CreateAuctionDTO): Promise<AuctionDTO> {
  const response = await apiClient.post<AuctionDTO>('/chit/auction/', payload)
  return response.data
}

export async function deleteAuction(auctionId: number): Promise<void> {
  await apiClient.delete(`/chit/auction/${auctionId}`)
}

export type { ApiError }

