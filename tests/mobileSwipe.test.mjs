import assert from 'node:assert/strict'
import test from 'node:test'
import { getSwipeDirection } from '../src/story/mobileSwipe.js'

test('classifies a left swipe', () => {
  assert.equal(getSwipeDirection(180, 100, 120, 110), -1)
})

test('classifies a right swipe', () => {
  assert.equal(getSwipeDirection(120, 100, 180, 110), 1)
})

test('ignores vertical, diagonal, and under-threshold movement', () => {
  assert.equal(getSwipeDirection(100, 100, 105, 180), 0)
  assert.equal(getSwipeDirection(100, 100, 180, 180), 0)
  assert.equal(getSwipeDirection(100, 100, 140, 105), 0)
})
