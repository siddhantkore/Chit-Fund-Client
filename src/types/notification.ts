export type NotificationConfigDTO = {
  id: number
  chitGroupId: number
  notificationType: string
  advanceDays: number
  enabled: boolean
  messageTemplate: string | null
  recurringDay: number | null
  createdAt: string
  updatedAt: string
}

export type CreateNotificationConfigDTO = {
  chitGroupId: number
  notificationType: string
  advanceDays: number
  enabled: boolean
  messageTemplate: string | null
  recurringDay: number | null
}

export type NotificationResponseDTO = {
  id: number
  message: string
  type: string
  status: string
  userId: number
  userName: string
  createdAt: string
}

