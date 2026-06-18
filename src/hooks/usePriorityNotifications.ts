import { useQuery } from '@tanstack/react-query'
import axiosClient from '../api/axiosClient'
import { logger } from '../shared/logger/logger'
import type { Notification } from '../types'
import { topPriorityNotifications } from '../utils/priorityInbox'
import type { RankedNotification } from '../utils/priorityInbox'

const fetchPriority = async (topN: number) => {
  logger.info('frontend', 'api', `Fetching notifications page=1`)
  const response = await axiosClient.get<{ notifications?: Notification[]; data?: Notification[] }>('/notifications', {
    params: { page: 1, limit: 100 },
  })
  const notifications = response.data.notifications ?? response.data.data ?? []
  const ranking = topPriorityNotifications(notifications, topN)
  logger.info('frontend', 'api', `Fetched ${ranking.length} notifications`)
  return ranking
}

export const usePriorityNotifications = (topN: number) => {
  return useQuery<RankedNotification[], Error>({
    queryKey: ['priorityNotifications', topN],
    queryFn: () => fetchPriority(topN),
    staleTime: 30000,
  })
}
