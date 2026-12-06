import { generateDisplacementPixels } from './refractionWorker'

const CACHE = new Map()

function pixelsToDataUrlSync(size, bevelRatio) {
  if (typeof document === 'undefined') return ''
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''
  const pixels = generateDisplacementPixels(size, bevelRatio)
  const imgData = new ImageData(pixels, size, size)
  ctx.putImageData(imgData, 0, 0)
  return canvas.toDataURL('image/png')
}

/**
 * Generates (and caches) an optical SDF normal displacement DataURL.
 * Uses a Web Worker + OffscreenCanvas when supported, falling back smoothly to main-thread Canvas.
 */
export function buildRefractionMapAsync(bevelRatio = 0.24, size = 256) {
  const key = `${size}:${bevelRatio.toFixed(2)}`
  if (CACHE.has(key)) return Promise.resolve(CACHE.get(key))

  if (typeof Worker === 'undefined' || typeof OffscreenCanvas === 'undefined') {
    const url = pixelsToDataUrlSync(size, bevelRatio)
    CACHE.set(key, url)
    return Promise.resolve(url)
  }

  return new Promise((resolve) => {
    try {
      const worker = new Worker(new URL('./refractionWorker.js', import.meta.url), {
        type: 'module',
      })
      const timeout = setTimeout(() => {
        worker.terminate()
        const url = pixelsToDataUrlSync(size, bevelRatio)
        CACHE.set(key, url)
        resolve(url)
      }, 1500)

      worker.onmessage = (e) => {
        clearTimeout(timeout)
        worker.terminate()
        const { dataUrl, error } = e.data || {}
        if (!error && dataUrl) {
          CACHE.set(key, dataUrl)
          resolve(dataUrl)
        } else {
          const url = pixelsToDataUrlSync(size, bevelRatio)
          CACHE.set(key, url)
          resolve(url)
        }
      }

      worker.onerror = () => {
        clearTimeout(timeout)
        worker.terminate()
        const url = pixelsToDataUrlSync(size, bevelRatio)
        CACHE.set(key, url)
        resolve(url)
      }

      worker.postMessage({ id: key, size, bevelRatio })
    } catch {
      const url = pixelsToDataUrlSync(size, bevelRatio)
      CACHE.set(key, url)
      resolve(url)
    }
  })
}
