// Generates public/og-image.png (1200x630), the preview shown when the site is shared.
// Colours come from the dark theme in app/globals.css, so the image follows the design tokens.
// Run: node scripts/generate-og-image.mjs  (needs network access to fetch the Google fonts once)
import { readFile, writeFile } from 'node:fs/promises'
import { createElement as h } from 'react'
import { ImageResponse } from 'next/dist/compiled/@vercel/og/index.node.js'

const root = new URL('..', import.meta.url)

const css = await readFile(new URL('app/globals.css', root), 'utf8')
const dark = css.slice(css.indexOf('[data-theme="dark"]'), css.indexOf('[data-theme="light"]'))
const token = (name) => {
  const match = dark.match(new RegExp(`--${name}:\\s*([^;]+);`))
  if (!match) throw new Error(`Token --${name} not found in app/globals.css`)
  return match[1].trim()
}
const rgb = (name, alpha) => `rgba(${token(`color-${name}`).split(/\s+/).join(', ')}, ${alpha})`

const bg = token('bg')
const text = token('text')
const accent = token('accent')
const muted = token('muted')

async function googleFont(family, weight) {
  const url = `https://fonts.googleapis.com/css2?family=${family.replace(/ /g, '+')}:wght@${weight}`
  // An old user agent makes Google Fonts serve TTF, which the renderer understands (it cannot read woff2).
  const sheet = await fetch(url, { headers: { 'User-Agent': 'Mozilla/4.0' } }).then((r) => r.text())
  const src = sheet.match(/src: url\((.+?)\) format/)
  if (!src) throw new Error(`Font ${family} ${weight} not found`)
  return fetch(src[1]).then((r) => r.arrayBuffer())
}

const [italiana, inter, interMedium] = await Promise.all([
  googleFont('Italiana', 400),
  googleFont('Inter', 400),
  googleFont('Inter', 500),
])

const photo = await readFile(new URL('public/margaux.png', root))
const photoSrc = `data:image/png;base64,${photo.toString('base64')}`

const image = h(
  'div',
  {
    style: {
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '72px 80px',
      backgroundColor: bg,
      backgroundImage: `radial-gradient(ellipse at 30% 40%, ${rgb('accent', 0.22)} 0%, transparent 65%)`,
      fontFamily: 'Inter',
      color: text,
    },
  },
  h(
    'div',
    { style: { display: 'flex', flexDirection: 'column', width: 760 } },
    h(
      'div',
      { style: { fontSize: 20, fontWeight: 500, letterSpacing: 4, color: muted, marginBottom: 28 } },
      'MARGAUX FRANCILLARD',
    ),
    h('div', { style: { fontFamily: 'Italiana', fontSize: 84, lineHeight: 1, whiteSpace: 'nowrap' } }, 'Product & System'),
    h(
      'div',
      { style: { display: 'flex', alignItems: 'flex-end', marginBottom: 36 } },
      h('div', { style: { fontFamily: 'Italiana', fontSize: 84, lineHeight: 1 } }, 'Designer'),
      h(
        'div',
        { style: { fontSize: 22, fontWeight: 500, letterSpacing: 4, color: accent, marginLeft: 18, marginBottom: 12 } },
        '• SAAS B2B',
      ),
    ),
    h(
      'div',
      { style: { fontSize: 28, lineHeight: 1.4, color: rgb('text', 0.75), marginBottom: 40 } },
      'Je repère où vos utilisateurs décrochent, repense le parcours et mesure qu’il convertit mieux.',
    ),
    h(
      'div',
      { style: { fontSize: 20, color: muted } },
      'Ex-Lead Design System chez Waalaxy · Montpellier & Remote',
    ),
  ),
  h('img', {
    src: photoSrc,
    width: 280,
    height: 280,
    style: { borderRadius: 9999, border: `3px solid ${accent}`, objectFit: 'cover' },
  }),
)

const response = new ImageResponse(image, {
  width: 1200,
  height: 630,
  fonts: [
    { name: 'Italiana', data: italiana, weight: 400, style: 'normal' },
    { name: 'Inter', data: inter, weight: 400, style: 'normal' },
    { name: 'Inter', data: interMedium, weight: 500, style: 'normal' },
  ],
})

const out = new URL('public/og-image.png', root)
await writeFile(out, Buffer.from(await response.arrayBuffer()))
console.log('✓ public/og-image.png written')
