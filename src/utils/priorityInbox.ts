import { MinHeap } from './minHeap'
import type { Notification, NotificationType } from '../types'

const priorityWeight: Record<NotificationType, number> = {
  Placement: 3,
  Result: 2,
  Event: 1,
}

export interface RankedNotification extends Notification {
  priorityScore: number
}

export const calculatePriorityScore = (notification: Notification): number => {
  const weight = priorityWeight[notification.notification_type] ?? 1
  const ageInSeconds = Math.max(0, Math.floor((Date.now() - new Date(notification.created_at).getTime()) / 1000))
  return weight * 1000000 - ageInSeconds
}

export const topPriorityNotifications = (notifications: Notification[], topN: number): RankedNotification[] => {
  const heap = new MinHeap<RankedNotification>((a, b) => a.priorityScore - b.priorityScore)

  for (const notification of notifications) {
    if (notification.read) {
      continue
    }
    const ranked = {
      ...notification,
      priorityScore: calculatePriorityScore(notification),
    }
    if (heap.size() < topN) {
      heap.push(ranked)
      continue
    }

    const lowest = heap.peek()
    if (lowest && ranked.priorityScore > lowest.priorityScore) {
      heap.pop()
      heap.push(ranked)
    }
  }

  return heap
    .toArray()
    .sort((a, b) => b.priorityScore - a.priorityScore)
}

export class PriorityInbox {
  private notifications = new Map<string, Notification>()
  private topN: number

  constructor(topN: number) {
    this.topN = topN
  }

  add(notification: Notification): RankedNotification[] {
    this.notifications.set(notification.id, notification)
    return this.getTop()
  }

  update(notification: Notification): RankedNotification[] {
    this.notifications.set(notification.id, notification)
    return this.getTop()
  }

  remove(notificationId: string): RankedNotification[] {
    this.notifications.delete(notificationId)
    return this.getTop()
  }

  getTop(): RankedNotification[] {
    return topPriorityNotifications(Array.from(this.notifications.values()), this.topN)
  }
}
