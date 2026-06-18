export type NotificationType = 'Placement' | 'Result' | 'Event'

export interface Notification {
  id: string
  title: string
  body: string
  notification_type: NotificationType
  read: boolean
  created_at: string
}

export interface NotificationPage {
  page: number
  limit: number
  total: number
  notifications: Notification[]
}
