/**
 * Validates the structure and invariants of src/data/story.json.
 * Used at build/test time so both `/` and `/resume` rely on verified data.
 */
export function validateStoryData(data) {
  const errors = []

  if (!data || typeof data !== 'object') {
    return ['Root story object is missing.']
  }

  const requiredOwner = ['name', 'role', 'email', 'cvUrl', 'links', 'ownerBounty']
  for (const field of requiredOwner) {
    if (data.owner?.[field] === undefined || data.owner?.[field] === '') {
      errors.push(`owner.${field} is required.`)
    }
  }

  if (typeof data.thesis !== 'string' || !data.thesis.trim()) {
    errors.push('thesis must be a non-empty string.')
  }

  if (!Array.isArray(data.chapters) || data.chapters.length !== 6) {
    errors.push('chapters must contain exactly 6 stations (Prologue + Chapters 1..5).')
  } else {
    const projectIds = new Set((data.projects || []).map((p) => p.id))
    data.chapters.forEach((ch, idx) => {
      if (!ch.id || !ch.title || !ch.sky || !ch.station) {
        errors.push(`chapters[${idx}] missing required fields.`)
      }
      if (!Array.isArray(ch.narration) || ch.narration.length === 0) {
        errors.push(`chapters[${idx}].narration must be non-empty.`)
      } else {
        ch.narration.forEach((n, nIdx) => {
          const wordCount = String(n.line || '').trim().split(/\s+/).filter(Boolean).length
          if (wordCount === 0 || wordCount > 14) {
            errors.push(`chapters[${idx}].narration[${nIdx}] must be 1..14 words (got ${wordCount}).`)
          }
        })
      }
      ;(ch.projectIds || []).forEach((pid) => {
        if (!projectIds.has(pid)) {
          errors.push(`chapters[${idx}] references unknown projectId "${pid}".`)
        }
      })
    })
  }

  if (!Array.isArray(data.projects) || data.projects.length === 0 || data.projects[0]?.id !== 'policyvault') {
    errors.push('projects must be non-empty and PolicyVault Nexus must be first.')
  }

  if (!Array.isArray(data.experience) || data.experience.length < 4) {
    errors.push('experience must list all 4 verified roles.')
  }

  if (!Array.isArray(data.education) || data.education.length < 2) {
    errors.push('education must list both verified degrees.')
  }

  if (!Array.isArray(data.awards) || data.awards.length < 6) {
    errors.push('awards must list all 6 verified honors/IP.')
  }

  if (!Array.isArray(data.leadership) || data.leadership.length < 4) {
    errors.push('leadership must list all 4 verified roles.')
  }

  if (!Array.isArray(data.skills) || data.skills.length < 4) {
    errors.push('skills must list all 4 verified categories.')
  }

  if (!Array.isArray(data.poster?.titles) || data.poster.titles.length !== 12) {
    errors.push('poster.titles must have 12 titles.')
  }

  const [minB, maxB] = data.poster?.bountyRange || []
  if (typeof minB !== 'number' || typeof maxB !== 'number' || maxB >= data.owner?.ownerBounty) {
    errors.push('poster.bountyRange must stay strictly below owner.ownerBounty.')
  }

  return errors
}
