export type MemberLoanResponseDTO = {
  id: number
  principle: number
  interestRate: number
  tenure: number
  currentPayable: number
  startDate: string
  endDate: string
  status: string
  chitGroupId: number
  chitGroupName: string
  chitGroupCode: string
  userId: number
  userName: string
  createdAt: string
  updatedAt: string
}

export type MemberLoanSummaryDTO = {
  userId: any
  loanId: number
  chitGroupId: number
  chitGroupName: string
  chitGroupCode: string
  principle: number
  currentPayable: number
  status: string
  daysRemaining: number | null
}

