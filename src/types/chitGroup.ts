export type ChitGroupStatus = 'ACTIVE' | 'COMPLETED' | 'PENDING' | 'INACTIVE'

export type ChitGroupDTO = {
  id: number
  groupCode: string
  name: string
  duration: number
  monthlyAmount: number
  totalMembers: number
  startDate: string
  status: ChitGroupStatus
  fundId: number | null
  createdAt: string
  updatedAt: string
}

export type CreateChitGroupDTO = {
  name: string
  duration: number
  monthlyAmount: number
  totalMembers: number
  startDate: string
}

