import { apiClient } from '@/lib/apiClient'
import type { PaymentDTO, CreatePaymentDTO } from '@/types/payment'
import type { ApiError } from '@/lib/apiError'

export async function getPaymentsByUserAndGroup(userId: number, groupId: number): Promise<PaymentDTO[]> {
  const response = await apiClient.get<PaymentDTO[]>(`/chit/payments/user/${userId}/group/${groupId}`)
  return response.data
}

export async function getPaymentsByGroup(groupId: number): Promise<PaymentDTO[]> {
  const response = await apiClient.get<PaymentDTO[]>(`/chit/payments/group/${groupId}`)
  return response.data
}

export async function createPayment(payload: CreatePaymentDTO): Promise<PaymentDTO> {
  const response = await apiClient.post<PaymentDTO>('/chit/payments/', payload)
  return response.data
}

export async function updatePaymentStatus(paymentId: number, status: string): Promise<PaymentDTO> {
  const response = await apiClient.put<PaymentDTO>(`/chit/payments/${paymentId}/status`, null, {
    params: { status },
  })
  return response.data
}

export type { ApiError }

