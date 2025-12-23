export type AuctionDTO = {
  id: number
  month: string
  winningAmount: number
  commission: number
  auctionDate: string
  remark: string | null
  winningMemberId: number
  winningMemberName: string
  chitGroupId: number
  chitGroupName: string
  createdAt: string
  updatedAt: string
}

export type CreateAuctionDTO = {
  month: string
  winningAmount: number
  commission: number
  auctionDate: string
  remark: string | null
  winningMemberId: number
  chitGroupId: number
}

