import story from '../data/story.json'

function fnv1a(str) {
  let h = 2166136261
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

export function computePosterTraits(name, dream) {
  const titles = story.poster.titles
  const [minBounty, maxBounty] = story.poster.bountyRange
  const ownerBounty = story.owner.ownerBounty

  const seed = `${String(name).toLowerCase()}|${String(dream).toLowerCase()}`
  const h1 = fnv1a(seed)
  const h2 = fnv1a(`title:${seed}`)

  const title = titles[h2 % titles.length]
  const rawRange = Math.max(1000, maxBounty - minBounty)
  const stepped = Math.round((minBounty + (h1 % rawRange)) / 1000) * 1000
  const bounty = Math.min(stepped, ownerBounty - 1000, maxBounty)

  return {
    title,
    bounty,
    formattedBounty: `฿${bounty.toLocaleString('en-IN')}`
  }
}
