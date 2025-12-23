export type UserStatus = 'ACTIVE'

export type MembershipDTO = {
  id: number
  userId: number
  userName: string
  chitGroupId: number
  chitGroupName: string
  chitGroupCode: string
  joinDate: string
  status: UserStatus
}

