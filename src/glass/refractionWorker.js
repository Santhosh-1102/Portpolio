/**
 * Procedural Rounded-Bevel Optical Displacement Map Worker
 * Generates exact 2D SDF surface normal displacement textures off-thread via OffscreenCanvas.
 */

function sdRoundedBox(px, py, bx, by, r) {
  const dx = Math.abs(px) - bx + r
  const dy = Math.abs(py) - by + r
  const outX = Math.max(dx, 0)
  const outY = Math.max(dy, 0)
  return Math.min(Math.max(dx, dy), 0) + Math.hypot(outX, outY) - r
}

export function generateDisplacementPixels(size = 256, bevelRatio = 0.24) {
  const data = new Uint8ClampedArray(size * size * 4)
  const half = size * 0.5
  const radius = half * 0.26
  const bevelWidth = half * bevelRatio

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const px = x + 0.5 - half
      const py = y + 0.5 - half
      const d = sdRoundedBox(px, py, half - 1, half - 1, radius)

      let dx = 0
      let dy = 0

      if (d < 0 && -d < bevelWidth) {
        const edgeDist = -d / bevelWidth // 0 at outer border, 1 where curved bezel meets flat center
        // Smooth convex glass meniscus curvature derivative
        const eps = 0.75
        const nxRaw =
          sdRoundedBox(px + eps, py, half - 1, half - 1, radius) -
          sdRoundedBox(px - eps, py, half - 1, half - 1, radius)
        const nyRaw =
          sdRoundedBox(px, py + eps, half - 1, half - 1, radius) -
          sdRoundedBox(px, py - eps, half - 1, half - 1, radius)
        const len = Math.hypot(nxRaw, nyRaw) || 1
        const nx = nxRaw / len
        const ny = nyRaw / len

        // Convex bevel steepness (strongest near glass edge, tapers smoothly to 0 in flat center)
        const slope = Math.cos(edgeDist * Math.PI * 0.5)
        const strength = Math.pow(slope, 1.35)
        dx = -nx * strength
        dy = -ny * strength
      }

      const idx = (y * size + x) * 4
      data[idx] = Math.round(128 + dx * 126)
      data[idx + 1] = Math.round(128 + dy * 126)
      data[idx + 2] = 128
      data[idx + 3] = 255
    }
  }

  return data
}

if (typeof self !== 'undefined' && typeof self.postMessage === 'function') {
  self.onmessage = async (event) => {
    const { id, size = 256, bevelRatio = 0.24 } = event.data || {}
    try {
      const pixels = generateDisplacementPixels(size, bevelRatio)
      if (typeof OffscreenCanvas !== 'undefined') {
        const canvas = new OffscreenCanvas(size, size)
        const ctx = canvas.getContext('2d')
        const imgData = new ImageData(pixels, size, size)
        ctx.putImageData(imgData, 0, 0)
        const blob = await canvas.convertToBlob({ type: 'image/png' })
        const reader = new FileReaderSync()
        const dataUrl = reader.readAsDataURL(blob)
        self.postMessage({ id, dataUrl })
      } else {
        self.postMessage({ id, pixels }, [pixels.buffer])
      }
    } catch {
      self.postMessage({ id, error: true })
    }
  }
}
