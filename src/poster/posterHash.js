import story from '../data/story.json'

function fnv1a(str) {
  let h = 2166136261
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

export const POSTER_EDITIONS = {
  glass: {
    id: 'glass',
    label: 'Sea Glass',
    paper: '#CFE6E1',
    ink: '#0C1A2B',
    muted: '#184F56',
    border: '#0C1A2B',
    stamp: '#184F56',
    frameBg: '#0C1A2B',
    accent: '#FFC24B'
  },
  dawn: {
    id: 'dawn',
    label: 'Cream',
    paper: '#F4E8D6',
    ink: '#0C1A2B',
    muted: '#6E3C20',
    border: '#0C1A2B',
    stamp: '#7A3E1E',
    frameBg: '#12243A',
    accent: '#FFC24B'
  },
  night: {
    id: 'night',
    label: 'Midnight Foil',
    paper: '#0C1A2B',
    ink: '#E8F1EF',
    muted: '#FFC24B',
    border: '#FFC24B',
    stamp: '#FFC24B',
    frameBg: '#07111D',
    accent: '#FFC24B'
  }
}

export function computePosterTraits(name, dream) {
  const titles = story.poster.titles
  const [minBounty, maxBounty] = story.poster.bountyRange
  const ownerBounty = story.owner.ownerBounty

  const seed = `${String(name).toLowerCase()}|${String(dream).toLowerCase()}`
  const h1 = fnv1a(seed)
  const h2 = fnv1a(`title:${seed}`)
  const h3 = fnv1a(`serial:${seed}`)

  const title = titles[h2 % titles.length]
  const rawRange = Math.max(1000, maxBounty - minBounty)
  const stepped = Math.round((minBounty + (h1 % rawRange)) / 1000) * 1000
  const bounty = Math.min(stepped, ownerBounty - 1000, maxBounty)
  const serial = `TL-${String(1000 + (h3 % 9000))}`

  return {
    title,
    bounty,
    serial,
    formattedBounty: `฿${bounty.toLocaleString('en-IN')}`
  }
}
