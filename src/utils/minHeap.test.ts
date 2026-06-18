import { describe, expect, it } from 'vitest'
import { MinHeap } from './minHeap'

describe('MinHeap', () => {
  it('maintains the smallest value at the top', () => {
    const heap = new MinHeap<number>((a, b) => a - b)
    heap.push(10)
    heap.push(3)
    heap.push(7)

    expect(heap.peek()).toBe(3)
    expect(heap.pop()).toBe(3)
    expect(heap.pop()).toBe(7)
    expect(heap.pop()).toBe(10)
    expect(heap.pop()).toBeUndefined()
  })
})
