import { useQuery } from '@tanstack/react-query'
import axiosClient from '../api/axiosClient'
import { logger } from '../shared/logger/logger'
import type { Notification, NotificationPage, NotificationType } from '../types'

export type NotificationFilter = NotificationType | 'All'

const fetchNotifications = async (page: number, limit: number, filter: NotificationFilter) => {
  logger.info('frontend', 'api', `Fetching notifications page=${page}`)

  const params: Record<string, string | number> = { page, limit }
  if (filter !== 'All') {
    params.notification_type = filter
  }

  const response = await axiosClient.get<{ notifications?: Notification[]; data?: Notification[]; page?: number; limit?: number; total?: number }>('/notifications', {
    params,
  })

  const notifications = response.data.notifications ?? response.data.data ?? []
  const result: NotificationPage = {
    notifications,
    page: response.data.page ?? page,
    limit: response.data.limit ?? limit,
    total: response.data.total ?? notifications.length,
  }

  logger.info('frontend', 'api', `Fetched ${result.notifications.length} notifications`)

  return result
}

export const useNotifications = (page: number, limit: number, filter: NotificationFilter) => {
  return useQuery<NotificationPage, Error>({
    queryKey: ['notifications', page, limit, filter],
    queryFn: () => fetchNotifications(page, limit, filter),
    staleTime: 30000,
  })
}
