/**
 * Local-only canvas posterization of an optional uploaded portrait.
 * Nothing is uploaded or persisted.
 */
export async function posterizePhotoFile(file) {
  if (!file || !file.type.startsWith('image/')) return null
  const url = URL.createObjectURL(file)
  try {
    const img = await new Promise((resolve, reject) => {
      const el = new Image()
      el.onload = () => resolve(el)
      el.onerror = reject
      el.src = url
    })

    const w = 640
    const h = 480
    const canvas = document.createElement('canvas')
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext('2d')

    // Cover-crop center/top
    const scale = Math.max(w / img.width, h / img.height)
    const sw = img.width * scale
    const sh = img.height * scale
    const dx = (w - sw) / 2
    const dy = Math.min(0, (h - sh) * 0.25)
    ctx.drawImage(img, dx, dy, sw, sh)

    const imgData = ctx.getImageData(0, 0, w, h)
    const d = imgData.data
    // 4-tone Sea Glass / Tidewater / Midnight Brine / Lantern duotone posterize
    for (let i = 0; i < d.length; i += 4) {
      const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]
      if (lum < 64) {
        d[i] = 12; d[i + 1] = 26; d[i + 2] = 43       // #0C1A2B
      } else if (lum < 128) {
        d[i] = 31; d[i + 1] = 111; d[i + 2] = 120     // #1F6F78
      } else if (lum < 192) {
        d[i] = 207; d[i + 1] = 230; d[i + 2] = 225    // #CFE6E1
      } else {
        d[i] = 255; d[i + 1] = 194; d[i + 2] = 75     // #FFC24B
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
  posterizedDataUrl
}) {
  if (document.fonts?.ready) {
    await document.fonts.ready
  }

  const W = 1080
  const H = 1350
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')

  // Outer Midnight Brine mat
  ctx.fillStyle = '#0C1A2B'
  ctx.fillRect(0, 0, W, H)

  // Sea Glass paper card
  const pad = 54
  ctx.fillStyle = '#CFE6E1'
  ctx.fillRect(pad, pad, W - pad * 2, H - pad * 2)

  ctx.strokeStyle = '#0C1A2B'
  ctx.lineWidth = 6
  ctx.strokeRect(pad + 22, pad + 22, W - (pad + 22) * 2, H - (pad + 22) * 2)

  // Header
  ctx.fillStyle = '#184F56'
  ctx.textAlign = 'center'
  ctx.font = '600 28px "Hanken Grotesk Variable", sans-serif'
  ctx.fillText('W A N T E D', W / 2, 146)

  ctx.font = '600 32px "Hanken Grotesk Variable", sans-serif'
  ctx.fillText(title, W / 2, 198)

  ctx.strokeStyle = '#0C1A2B'
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.moveTo(120, 230)
  ctx.lineTo(W - 120, 230)
  ctx.stroke()

  // Portrait box
  const px = 130
  const py = 270
  const pw = W - 260
  const ph = 590
  ctx.fillStyle = '#0C1A2B'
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
    // Default silhouette bust
    ctx.fillStyle = '#1F6F78'
    ctx.beginPath()
    ctx.arc(W / 2, py + 215, 96, 0, Math.PI * 2)
    ctx.fill()

    ctx.beginPath()
    ctx.moveTo(W / 2 - 210, py + ph)
    ctx.bezierCurveTo(W / 2 - 210, py + 390, W / 2 - 110, py + 345, W / 2, py + 345)
    ctx.bezierCurveTo(W / 2 + 110, py + 345, W / 2 + 210, py + 390, W / 2 + 210, py + ph)
    ctx.closePath()
    ctx.fill()

    ctx.fillStyle = '#FFC24B'
    ctx.beginPath()
    ctx.arc(px + pw - 90, py + 92, 18, 0, Math.PI * 2)
    ctx.fill()
  }

  ctx.strokeStyle = '#0C1A2B'
  ctx.lineWidth = 5
  ctx.strokeRect(px, py, pw, ph)

  // Auto-fit name
  ctx.fillStyle = '#0C1A2B'
  let fontSize = 86
  while (fontSize > 38) {
    ctx.font = `400 ${fontSize}px "Gloock", Georgia, serif`
    if (ctx.measureText(name).width <= W - 220) break
    fontSize -= 4
  }
  ctx.fillText(name, W / 2, 970)

  // Dream line (wrap up to 2 lines cleanly)
  ctx.fillStyle = '#184F56'
  ctx.font = '500 32px "Hanken Grotesk Variable", sans-serif'
  const dreamText = `For: ${dream}`
  if (ctx.measureText(dreamText).width <= W - 240) {
    ctx.fillText(dreamText, W / 2, 1038)
  } else {
    const words = dreamText.split(' ')
    const mid = Math.ceil(words.length / 2)
    ctx.fillText(words.slice(0, mid).join(' '), W / 2, 1026)
    ctx.fillText(words.slice(mid).join(' '), W / 2, 1068)
  }

  // Divider + Bounty
  ctx.strokeStyle = '#0C1A2B'
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.moveTo(120, 1118)
  ctx.lineTo(W - 120, 1118)
  ctx.stroke()

  ctx.fillStyle = '#184F56'
  ctx.textAlign = 'left'
  ctx.font = '600 28px "Hanken Grotesk Variable", sans-serif'
  ctx.fillText('BOUNTY', 130, 1200)

  ctx.fillStyle = '#0C1A2B'
  ctx.textAlign = 'right'
  ctx.font = '400 66px "Gloock", Georgia, serif'
  ctx.fillText(bountyText, W - 130, 1208)

  ctx.fillStyle = '#184F56'
  ctx.textAlign = 'center'
  ctx.font = '500 22px "Hanken Grotesk Variable", sans-serif'
  ctx.fillText('The Long Take — thesoham2203.vercel.app', W / 2, 1258)

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png')
  })
}
