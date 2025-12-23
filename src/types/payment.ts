export type PaymentDTO = {
  id: number
  month: string
  amountPaid: number
  paymentDate: string
  mode: string
  status: string
  userId: number
  userName: string
  chitGroupId: number
  chitGroupName: string
  createdAt: string
  updatedAt: string
}

export type CreatePaymentDTO = {
  month: string
  amountPaid: number
  paymentDate: string
  mode: string
  userId: number
  chitGroupId: number
}

