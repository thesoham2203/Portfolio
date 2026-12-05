import assert from 'node:assert/strict'
import test from 'node:test'
import story from '../src/data/story.json' with { type: 'json' }

test('the opening communicates the role and strongest proof', () => {
  assert.match(story.owner.role, /AARESS Enterprises/)
  assert.match(story.owner.roleLine, /full-time/i)
  assert.ok(story.owner.primaryProofs)
  assert.equal(story.owner.primaryProofs.length >= 3, true)
})

test('the chapter navigation has short labels', () => {
  for (const chapter of story.chapters) {
    assert.ok(chapter.navLabel)
  }
})

test('the portfolio data contains no owner bounty or reward', () => {
  assert.equal(story.owner.ownerBounty, undefined)
  assert.equal(story.poster.bountyRange, undefined)
  const serialized = JSON.stringify(story)
  assert.doesNotMatch(serialized, /1250000|1249000/)
})
