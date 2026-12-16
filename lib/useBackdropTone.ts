import { useEffect, useState, type RefObject } from 'react'

export type Tone = 'dark' | 'light'

type Media = HTMLImageElement | HTMLVideoElement

// Each image is shrunk to a small grid, read once, then kept
const GRID = 24
const COLUMNS = 16
const ROWS = [0.3, 0.7]

// Two thresholds, so the bar doesn't flicker between tones on a mid-tone image
const TO_LIGHT = 0.35
const TO_DARK = 0.25

// Approximate luminance of the page background in each theme
const PAGE_LUMINANCE: Record<Tone, number> = { dark: 0, light: 0.87 }

const linear = (channel: number) => {
  const c = channel / 255
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
}

function readPixels(media: Media, ctx: CanvasRenderingContext2D): Uint8ClampedArray | null {
  try {
    ctx.clearRect(0, 0, GRID, GRID)
    ctx.drawImage(media, 0, 0, GRID, GRID)
    return ctx.getImageData(0, 0, GRID, GRID).data
  } catch {
    // Image from another domain: the browser refuses to read it
    return null
  }
}

/** Tone of what sits behind a fixed glass bar: its content can then switch to the readable theme. */
export function useBackdropTone(barRef: RefObject<HTMLElement>, pageTone: Tone, active: boolean): Tone {
  const [tone, setTone] = useState<Tone>(pageTone)

  useEffect(() => {
    setTone(pageTone)
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = GRID
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!active || !ctx) return

    const cache = new Map<string, Uint8ClampedArray | null>()
    const pixelsOf = (media: Media) => {
      // A video changes all the time, an image never does
      if (media instanceof HTMLVideoElement) return media.readyState >= 2 ? readPixels(media, ctx) : null
      if (!media.complete || !media.naturalWidth) return null
      const key = media.currentSrc
      if (!cache.has(key)) cache.set(key, readPixels(media, ctx))
      return cache.get(key) ?? null
    }

    const luminanceAt = (x: number, y: number, media: Media, rect: DOMRect, pixels: Uint8ClampedArray) => {
      let u = (x - rect.left) / rect.width
      let v = (y - rect.top) / rect.height
      if (getComputedStyle(media).objectFit === 'cover') {
        const w = media instanceof HTMLVideoElement ? media.videoWidth : media.naturalWidth
        const h = media instanceof HTMLVideoElement ? media.videoHeight : media.naturalHeight
        const ratio = rect.width / rect.height / (w / h)
        if (ratio > 1) v = 0.5 + (v - 0.5) / ratio
        else u = 0.5 + (u - 0.5) * ratio
      }
      const cell = (n: number) => Math.min(GRID - 1, Math.max(0, Math.floor(n * GRID)))
      const i = (cell(v) * GRID + cell(u)) * 4
      const alpha = pixels[i + 3] / 255
      const lum = 0.2126 * linear(pixels[i]) + 0.7152 * linear(pixels[i + 1]) + 0.0722 * linear(pixels[i + 2])
      return lum * alpha + PAGE_LUMINANCE[pageTone] * (1 - alpha)
    }

    const measure = () => {
      const bar = barRef.current?.getBoundingClientRect()
      if (!bar) return
      const behind = Array.from(document.querySelectorAll<Media>('main img, main video')).flatMap((media) => {
        const rect = media.getBoundingClientRect()
        if (!rect.width || rect.bottom <= bar.top || rect.top >= bar.bottom) return []
        const pixels = pixelsOf(media)
        return pixels ? [{ media, rect, pixels }] : []
      })

      let total = 0
      for (const row of ROWS) {
        for (let col = 0; col < COLUMNS; col++) {
          const x = bar.left + (bar.width * (col + 0.5)) / COLUMNS
          const y = bar.top + bar.height * row
          const hit = behind.find(({ rect }) => x >= rect.left && x < rect.right && y >= rect.top && y < rect.bottom)
          total += hit ? luminanceAt(x, y, hit.media, hit.rect, hit.pixels) : PAGE_LUMINANCE[pageTone]
        }
      }
      const average = total / (COLUMNS * ROWS.length)
      setTone((current) => (average > TO_LIGHT ? 'light' : average < TO_DARK ? 'dark' : current))
    }

    let frame = 0
    const schedule = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(measure)
    }

    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    // "load" doesn't bubble: listen on the way down to catch images that arrive late
    document.addEventListener('load', schedule, true)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      document.removeEventListener('load', schedule, true)
    }
  }, [barRef, pageTone, active])

  return tone
}
