import { POSTER_EDITIONS } from './posterHash'

/**
 * Local-only canvas image processor for optional visitor portraits.
 * Supports 'duotone' | 'engraving' | 'natural'. Never uploads or stores files.
 */
export async function processPhotoFile(file, finish = 'duotone') {
  if (!file || !file.type.startsWith('image/')) return null
  const url = URL.createObjectURL(file)
  try {
    const img = await new Promise((resolve, reject) => {
      const el = new Image()
      el.onload = () => resolve(el)
      el.onerror = reject
      el.src = url
    })

    const w = 720
    const h = 540
    const canvas = document.createElement('canvas')
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext('2d')

    const scale = Math.max(w / img.width, h / img.height)
    const sw = img.width * scale
    const sh = img.height * scale
    const dx = (w - sw) / 2
    const dy = Math.min(0, (h - sh) * 0.25)
    ctx.drawImage(img, dx, dy, sw, sh)

    if (finish === 'natural') {
      return canvas.toDataURL('image/png')
    }

    const imgData = ctx.getImageData(0, 0, w, h)
    const d = imgData.data

    if (finish === 'engraving') {
      // Crisp high-contrast ink engraving on Sea Glass paper
      for (let i = 0; i < d.length; i += 4) {
        const x = (i / 4) % w
        const y = Math.floor(i / 4 / w)
        const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]
        const hatch = (y % 4 === 0 || (x + y) % 6 === 0) ? -18 : 12
        const v = lum + hatch
        if (v < 118) {
          d[i] = 12; d[i + 1] = 26; d[i + 2] = 43
        } else {
          d[i] = 207; d[i + 1] = 230; d[i + 2] = 225
        }
      }
    } else {
      // 4-tone Sea Glass / Tidewater / Midnight Brine / Lantern duotone posterize
      for (let i = 0; i < d.length; i += 4) {
        const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]
        if (lum < 64) {
          d[i] = 12; d[i + 1] = 26; d[i + 2] = 43
        } else if (lum < 128) {
          d[i] = 31; d[i + 1] = 111; d[i + 2] = 120
        } else if (lum < 192) {
          d[i] = 207; d[i + 1] = 230; d[i + 2] = 225
        } else {
          d[i] = 255; d[i + 1] = 194; d[i + 2] = 75
        }
      }
    }

    ctx.putImageData(imgData, 0, 0)
    return canvas.toDataURL('image/png')
  } finally {
    URL.revokeObjectURL(url)
  }
}

export async function renderPosterPngBlob({
  name,
  title,
  dream,
  bountyText,
  serial = 'TL-4995',
  edition = 'glass',
  posterizedDataUrl
}) {
  if (document.fonts?.ready) {
    await document.fonts.ready
  }

  const pal = POSTER_EDITIONS[edition] || POSTER_EDITIONS.glass
  const W = 1080
  const H = 1350
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')

  // Outer mat
  ctx.fillStyle = edition === 'night' ? '#07111D' : '#0C1A2B'
  ctx.fillRect(0, 0, W, H)

  // Broadsheet sheet
  const pad = 48
  ctx.fillStyle = pal.paper
  ctx.fillRect(pad, pad, W - pad * 2, H - pad * 2)

  // Subtle grain speckles
  ctx.fillStyle = edition === 'night' ? 'rgba(232,241,239,0.035)' : 'rgba(12,26,43,0.035)'
  for (let gx = pad + 18; gx < W - pad; gx += 36) {
    for (let gy = pad + 18; gy < H - pad; gy += 36) {
      if ((gx + gy) % 72 === 0) ctx.fillRect(gx, gy, 2, 2)
    }
  }

  // Double border + corner rivets
  ctx.strokeStyle = pal.border
  ctx.lineWidth = 6
  ctx.strokeRect(pad, pad, W - pad * 2, H - pad * 2)
  ctx.lineWidth = 2.5
  ctx.strokeRect(pad + 22, pad + 22, W - (pad + 22) * 2, H - (pad + 22) * 2)

  const rivets = [
    [pad + 22, pad + 22],
    [W - pad - 22, pad + 22],
    [pad + 22, H - pad - 22],
    [W - pad - 22, H - pad - 22]
  ]
  ctx.fillStyle = pal.border
  for (const [rx, ry] of rivets) {
    ctx.beginPath()
    ctx.arc(rx, ry, 7, 0, Math.PI * 2)
    ctx.fill()
  }

  // Masthead metadata
  ctx.fillStyle = pal.muted
  ctx.font = '600 21px "Hanken Grotesk Variable", sans-serif'
  ctx.textAlign = 'left'
  ctx.fillText('HARBOUR REGISTRY', 112, 126)
  ctx.textAlign = 'right'
  ctx.fillText(`NO. ${serial}`, W - 112, 126)

  // WANTED with flanking rules
  ctx.strokeStyle = pal.border
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(112, 178)
  ctx.lineTo(360, 178)
  ctx.moveTo(W - 360, 178)
  ctx.lineTo(W - 112, 178)
  ctx.stroke()

  ctx.fillStyle = pal.ink
  ctx.textAlign = 'center'
  ctx.font = '400 64px "Gloock", Georgia, serif'
  ctx.fillText('WANTED', W / 2, 198)

  ctx.fillStyle = pal.muted
  ctx.font = '600 26px "Hanken Grotesk Variable", sans-serif'
  ctx.fillText(title.toUpperCase(), W / 2, 246)

  ctx.strokeStyle = pal.border
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.moveTo(112, 272)
  ctx.lineTo(W - 112, 272)
  ctx.stroke()

  // Portrait aperture
  const px = 118
  const py = 304
  const pw = W - 236
  const ph = 560
  ctx.fillStyle = pal.frameBg
  ctx.fillRect(px, py, pw, ph)

  if (posterizedDataUrl) {
    const img = await new Promise((resolve, reject) => {
      const el = new Image()
      el.onload = () => resolve(el)
      el.onerror = reject
      el.src = posterizedDataUrl
    })
    ctx.drawImage(img, px, py, pw, ph)
  } else {
    // Maritime compass watermark + stars + silhouette
    const cx = W / 2
    const cy = py + ph / 2
    ctx.strokeStyle = 'rgba(207, 230, 225, 0.14)'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.arc(cx, cy, 190, 0, Math.PI * 2)
    ctx.stroke()
    ctx.strokeStyle = 'rgba(255, 194, 75, 0.2)'
    ctx.beginPath()
    ctx.arc(cx, cy, 138, 0, Math.PI * 2)
    ctx.stroke()

    ctx.fillStyle = 'rgba(232, 241, 239, 0.6)'
    for (const [sx, sy, sr] of [[px + 110, py + 90, 3], [px + 220, py + 58, 2.5], [px + pw - 200, py + 76, 3], [px + pw - 95, py + 150, 2.5]]) {
      ctx.beginPath()
      ctx.arc(sx, sy, sr, 0, Math.PI * 2)
      ctx.fill()
    }

    // Lantern beacon
    ctx.fillStyle = 'rgba(255, 194, 75, 0.18)'
    ctx.beginPath()
    ctx.arc(px + pw - 140, py + 105, 40, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#FFC24B'
    ctx.beginPath()
    ctx.arc(px + pw - 140, py + 105, 13, 0, Math.PI * 2)
    ctx.fill()

    // Bust silhouette
    ctx.fillStyle = '#1F6F78'
    ctx.beginPath()
    ctx.arc(cx, py + 205, 86, 0, Math.PI * 2)
    ctx.fill()

    ctx.beginPath()
    ctx.moveTo(cx - 210, py + ph)
    ctx.bezierCurveTo(cx - 210, py + 390, cx - 115, py + 332, cx, py + 332)
    ctx.bezierCurveTo(cx + 115, py + 332, cx + 210, py + 390, cx + 210, py + ph)
    ctx.closePath()
    ctx.fill()

    // Collar V-trim
    ctx.strokeStyle = 'rgba(207, 230, 225, 0.55)'
    ctx.lineWidth = 6
    ctx.beginPath()
    ctx.moveTo(cx - 60, py + 332)
    ctx.lineTo(cx, py + 402)
    ctx.lineTo(cx + 60, py + 332)
    ctx.stroke()

    // Wave base
    ctx.fillStyle = 'rgba(8, 19, 32, 0.72)'
    ctx.beginPath()
    ctx.moveTo(px, py + ph - 52)
    ctx.quadraticCurveTo(px + pw * 0.25, py + ph - 78, px + pw * 0.5, py + ph - 52)
    ctx.quadraticCurveTo(px + pw * 0.75, py + ph - 26, px + pw, py + ph - 52)
    ctx.lineTo(px + pw, py + ph)
    ctx.lineTo(px, py + ph)
    ctx.closePath()
    ctx.fill()
  }

  ctx.strokeStyle = pal.border
  ctx.lineWidth = 5
  ctx.strokeRect(px, py, pw, ph)

  // Circular Harbour Seal overlapping bottom-right of portrait
  ctx.save()
  ctx.translate(px + pw - 34, py + ph - 12)
  ctx.rotate(-0.18)
  ctx.fillStyle = pal.paper
  ctx.beginPath()
  ctx.arc(0, 0, 74, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = pal.stamp
  ctx.lineWidth = 5
  ctx.stroke()
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.arc(0, 0, 62, 0, Math.PI * 2)
  ctx.stroke()
  ctx.fillStyle = pal.stamp
  ctx.textAlign = 'center'
  ctx.font = '700 17px "Hanken Grotesk Variable", sans-serif'
  ctx.fillText('THE LONG', 0, -10)
  ctx.fillText('TAKE', 0, 10)
  ctx.font = '600 13px "Hanken Grotesk Variable", sans-serif'
  ctx.fillText('VERIFIED', 0, 30)
  ctx.restore()

  // Auto-fit name
  ctx.fillStyle = pal.ink
  ctx.textAlign = 'center'
  let fontSize = 84
  while (fontSize > 38) {
    ctx.font = `400 ${fontSize}px "Gloock", Georgia, serif`
    if (ctx.measureText(name).width <= W - 210) break
    fontSize -= 4
  }
  ctx.fillText(name, W / 2, 976)

  // Dream (wrapped up to 2 lines)
  ctx.fillStyle = pal.ink
  ctx.font = '500 32px "Hanken Grotesk Variable", sans-serif'
  const dreamText = `For: ${dream}`
  if (ctx.measureText(dreamText).width <= W - 220) {
    ctx.fillText(dreamText, W / 2, 1042)
  } else {
    const words = dreamText.split(' ')
    const mid = Math.ceil(words.length / 2)
    ctx.fillText(words.slice(0, mid).join(' '), W / 2, 1030)
    ctx.fillText(words.slice(mid).join(' '), W / 2, 1072)
  }

  // Reward ledger footer
  ctx.strokeStyle = pal.border
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.moveTo(112, 1126)
  ctx.lineTo(W - 112, 1126)
  ctx.stroke()

  ctx.fillStyle = pal.muted
  ctx.textAlign = 'left'
  ctx.font = '700 24px "Hanken Grotesk Variable", sans-serif'
  ctx.fillText('REWARD', 118, 1192)
  ctx.font = '500 22px "Hanken Grotesk Variable", sans-serif'
  ctx.fillText('Nashik Harbour', 118, 1226)

  ctx.fillStyle = pal.ink
  ctx.textAlign = 'right'
  ctx.font = '400 64px "Gloock", Georgia, serif'
  ctx.fillText(bountyText, W - 118, 1216)

  ctx.fillStyle = pal.muted
  ctx.textAlign = 'center'
  ctx.font = '500 18px "Hanken Grotesk Variable", sans-serif'
  ctx.fillText('thesoham2203.vercel.app · No cookies · Poster lives in the link', W / 2, 1266)

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png')
  })
}
