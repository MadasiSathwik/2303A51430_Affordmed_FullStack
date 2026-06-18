import { describe, expect, it } from 'vitest'
import { PriorityInbox, calculatePriorityScore, topPriorityNotifications } from './priorityInbox'
import type { Notification } from '../types'

const sampleNotifications: Notification[] = [
  {
    id: '1',
    title: 'Placement drive open',
    body: 'New placement opportunity available.',
    notification_type: 'Placement',
    read: false,
    created_at: new Date(Date.now() - 60 * 1000).toISOString(),
  },
  {
    id: '2',
    title: 'Result released',
    body: 'Semester results are live.',
    notification_type: 'Result',
    read: false,
    created_at: new Date(Date.now() - 3600 * 1000).toISOString(),
  },
  {
    id: '3',
    title: 'Campus event',
    body: 'Tech meetup tomorrow.',
    notification_type: 'Event',
    read: false,
    created_at: new Date(Date.now() - 10 * 1000).toISOString(),
  },
]

describe('PriorityInbox utilities', () => {
  it('calculates a positive score for a fresh notification', () => {
    const notification = sampleNotifications[0]
    const score = calculatePriorityScore(notification)
    expect(score).toBeGreaterThan(0)
  })

  it('returns top N unread notifications in descending priority order', () => {
    const results = topPriorityNotifications(sampleNotifications, 2)
    expect(results.length).toBe(2)
    expect(results[0].notification_type).toBe('Placement')
  })
})

describe('PriorityInbox class', () => {
  it('maintains dynamic top notifications while updating entries', () => {
    const inbox = new PriorityInbox(2)
    inbox.add(sampleNotifications[0])
    inbox.add(sampleNotifications[1])
    expect(inbox.getTop().length).toBe(2)

    const updated = { ...sampleNotifications[1], notification_type: 'Placement' as const }
    inbox.update(updated)
    const top = inbox.getTop()
    expect(top[0].notification_type).toBe('Placement')
    expect(top.length).toBe(2)
  })
})
