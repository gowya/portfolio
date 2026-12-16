import gsap from 'gsap'
import { prefersReducedMotion } from './motion'

// How far the edges move towards the viewer. The angle follows the card size, so a small card
// tilts visibly and a full-width one stays calm
const EDGE_DEPTH_PX = 24
const MAX_TILT_DEG = 5
const tiltFor = (size: number) => Math.min(MAX_TILT_DEG, (Math.atan(EDGE_DEPTH_PX / (size / 2)) * 180) / Math.PI)

// Tilt and reed overlay. The border and the link change in CSS (.card-link), so they follow the theme
export function applyCardHoverAnimation(card: HTMLElement): () => void {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return () => {}
  if (prefersReducedMotion()) return () => {}

  // Inject reed glass overlay as first child so content sits above it
  const overlay = document.createElement('div')
  overlay.style.cssText = [
    'position:absolute',
    'inset:0',
    'pointer-events:none',
    'background-color:var(--card-overlay-base)',
    'background-image:radial-gradient(ellipse at center, var(--card-overlay-glow) 0%, transparent 70%), repeating-linear-gradient(90deg, var(--card-overlay-stripe-a) 0px, var(--card-overlay-stripe-b) 1.5px, var(--card-overlay-stripe-c) 2px, transparent 2.5px, transparent 6px)',
    'background-size:100% 100%, 6px 100%',
    'border-radius:inherit',
    'opacity:0',
  ].join(';')
  card.insertBefore(overlay, card.firstChild)

  // Tilt setup
  gsap.set(card, { transformPerspective: 800, transformOrigin: 'center center' })
  const setRotY = gsap.quickTo(card, 'rotationY', { duration: 0.35, ease: 'power3.out' })
  const setRotX = gsap.quickTo(card, 'rotationX', { duration: 0.35, ease: 'power3.out' })

  const onEnter = () => {
    gsap.to(overlay, { opacity: 0.35, duration: 0.4, ease: 'power2.out' })
    gsap.to(card,    { scale: 1.015, duration: 0.3, ease: 'power2.out' })
  }

  const onMove = (e: MouseEvent) => {
    const rect = card.getBoundingClientRect()
    const nx = ((e.clientX - rect.left) / rect.width  - 0.5) * 2
    const ny = ((e.clientY - rect.top)  / rect.height - 0.5) * 2
    setRotY(nx * tiltFor(card.offsetWidth))
    setRotX(-ny * tiltFor(card.offsetHeight))
  }

  const onLeave = () => {
    gsap.to(overlay, { opacity: 0, duration: 0.3 })
    gsap.to(card,    { scale: 1, duration: 0.5, ease: 'power2.out' })
    setRotY(0)
    setRotX(0)
  }

  card.addEventListener('mouseenter', onEnter)
  card.addEventListener('mousemove',  onMove)
  card.addEventListener('mouseleave', onLeave)

  return () => {
    card.removeEventListener('mouseenter', onEnter)
    card.removeEventListener('mousemove',  onMove)
    card.removeEventListener('mouseleave', onLeave)
    overlay.remove()
  }
}
