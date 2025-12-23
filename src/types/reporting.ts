export type GroupFinancialSummaryDTO = {
  chitGroupId: number
  chitGroupName: string
  chitGroupCode: string
  totalMembers: number
  monthlyContributionAmount: number
  totalContributionsCollected: number
  totalLoansOutstanding: number
  fundBalanceApprox: number
  asOfDate: string
}

export type MemberGroupFinancialSummaryDTO = {
  userId: number
  userName: string
  chitGroupId: number
  chitGroupName: string
  chitGroupCode: string
  totalContributionsPaid: number
  currentLoanPayable: number | null
  estimatedProfitShare: number | null
  asOfDate: string
}

