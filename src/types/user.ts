export type UserRole = 'ADMIN' | 'MEMBER' | 'ACCOUNTANT'

export type UserDTO = {
  id: number
  name: string
  username: string
  phone: number
  email: string
  role: UserRole
  createdAt: string
  updatedAt: string
}

export type CreateUserDTO = {
  name: string
  username: string
  phone: number
  email: string
  password: string
  role: UserRole
}

export type UpdateUserDTO = {
  name: string
  phone: number
  email: string
}

export type ChangePasswordDTO = {
  currentPassword: string
  newPassword: string
}


