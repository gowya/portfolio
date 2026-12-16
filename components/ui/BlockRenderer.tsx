'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { prefersReducedMotion } from '@/lib/motion'
import type { Block } from '@/lib/types'

type VideoProps = Omit<Extract<Block, { type: 'video' }>, 'type'>

// autoplay : une démo en boucle, muette, comme un GIF. Sinon : un film avec ses contrôles.
// Si le système demande moins d'animations, la démo reste sur son poster, avec ses contrôles.
function Video({ src, poster, caption, autoplay }: VideoProps) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video || !autoplay || !prefersReducedMotion()) return
    video.autoplay = false
    video.pause()
    video.currentTime = 0
    video.controls = true
  }, [autoplay])

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      {...(autoplay ? { autoPlay: true, muted: true, loop: true } : { controls: true })}
      playsInline
      preload="metadata"
      className="w-full h-auto block"
      aria-label={caption}
    />
  )
}

// Renders one content block. Shared by case studies and guides.
export default function BlockRenderer({ block }: { block: Block }) {
  switch (block.type) {
    case 'p':
      return (
        <p className="text-muted leading-relaxed mb-5 text-[1.0625rem]">
          {block.text}
        </p>
      )

    case 'h3':
      return (
        <h3 className="font-display font-semibold text-lg text-text mb-3 mt-8">
          {block.text}
        </h3>
      )

    case 'quote':
      return (
        <blockquote className="border-l-2 border-accent pl-5 my-7">
          <p className="text-text/90 leading-relaxed italic text-[1.0625rem]">
            {block.text}
          </p>
          {block.source && (
            <cite className="block mt-2 text-muted text-sm not-italic">
              {block.source}
            </cite>
          )}
        </blockquote>
      )

    case 'callout':
      return (
        <div className="bg-surface border border-border rounded-xl p-5 my-6">
          <p className="text-text/90 text-sm leading-relaxed">{block.text}</p>
        </div>
      )

    case 'layers':
      return (
        <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8 mb-5">
          <p className="flex-1 text-muted leading-relaxed text-[1.0625rem]">
            {block.text}
          </p>
          <figure className="w-full sm:w-56 shrink-0">
            <ol className="flex flex-col gap-1.5">
              {block.layers.map((layer, i) => {
                const isBase = i === block.layers.length - 1
                return (
                  <li
                    key={i}
                    className={`rounded-lg border px-3 py-2 ${
                      isBase ? 'border-accent/60 bg-accent/10' : 'border-border bg-surface'
                    }`}
                  >
                    <span className={`block text-sm font-medium ${isBase ? 'text-accent' : 'text-text'}`}>
                      {layer.name}
                    </span>
                    <span className="block text-muted text-xs leading-snug">{layer.detail}</span>
                  </li>
                )
              })}
            </ol>
            {block.caption && (
              <figcaption className="text-muted text-xs text-center mt-2">
                {block.caption}
              </figcaption>
            )}
          </figure>
        </div>
      )

    case 'link':
      return (
        <p className="my-6">
          <a href={block.href} target="_blank" rel="noopener noreferrer" className="btn-secondary">
            {block.label}
          </a>
        </p>
      )

    case 'list':
      return (
        <ul className="space-y-3 mb-6">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-3 text-muted text-[1.0625rem] leading-relaxed">
              <span className="text-accent mt-1.5 shrink-0 text-xs">◆</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )

    case 'img':
      return (
        <figure className={block.portrait ? 'my-8 max-w-[280px] mx-auto' : 'my-8'}>
          <div className="relative rounded-xl overflow-hidden border border-border bg-bg-card">
            <Image
              src={block.src}
              alt={block.caption ?? ''}
              width={1200}
              height={800}
              className="w-full h-auto"
              unoptimized={block.src.endsWith('.gif')}
            />
          </div>
          {block.caption && (
            <figcaption className="text-muted text-xs text-center mt-3">
              {block.caption}
            </figcaption>
          )}
        </figure>
      )

    case 'video':
      return (
        <figure className="my-8">
          <div className="relative rounded-xl overflow-hidden border border-border bg-bg-card">
            <Video src={block.src} poster={block.poster} caption={block.caption} autoplay={block.autoplay} />
          </div>
          {block.caption && (
            <figcaption className="text-muted text-xs text-center mt-3">
              {block.caption}
            </figcaption>
          )}
        </figure>
      )

    case 'grid':
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-8">
          {block.images.map((img, i) => (
            <figure key={i}>
              <div className="relative rounded-xl overflow-hidden border border-border bg-bg-card">
                <Image
                  src={img.src}
                  alt={img.caption ?? ''}
                  width={800}
                  height={600}
                  className="w-full h-auto"
                />
              </div>
              {img.caption && (
                <figcaption className="text-muted text-xs text-center mt-2">
                  {img.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      )

    default:
      return null
  }
}
