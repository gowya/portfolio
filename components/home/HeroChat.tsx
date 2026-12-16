'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useLang } from '@/lib/i18n'
import { CHAT, FALLBACK_WAITING, SUGGESTED_IDS, findAnswerId } from '@/lib/chat-data'
import { BOOKING_URL } from '@/lib/links'

// Ids rather than text, so the conversation follows the FR/EN toggle
type Message =
  | { from: 'visitor'; answerId: string }
  | { from: 'visitor'; text: string }
  | { from: 'margaux'; answerId: string | null }

// Time each waiting sentence stays on screen
const WAITING_STEP_MS = 1150

function AnswerLink({ label, href }: { label: string; href: string }) {
  const className =
    'mt-2 inline-block text-accent underline underline-offset-4 decoration-accent/40 hover:decoration-accent'
  return href.startsWith('/') ? (
    <Link href={href} className={className}>{label}</Link>
  ) : (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{label}</a>
  )
}

function TypingDots() {
  return (
    <span aria-hidden="true" className="flex shrink-0 gap-1">
      {[0, 150, 300].map((delay) => (
        <span
          key={delay}
          className="h-1.5 w-1.5 rounded-full bg-accent motion-safe:animate-typing-dot"
          style={{ animationDelay: `${delay}ms` }}
        />
      ))}
    </span>
  )
}

export default function HeroChat() {
  const { t, lang } = useLang()
  const [messages, setMessages] = useState<Message[]>([])
  // What Margaux is "doing" before she answers, null when she is not typing
  const [waiting, setWaiting] = useState<{ answerId: string | null; step: number } | null>(null)
  const [input, setInput] = useState('')
  const logRef = useRef<HTMLDivElement>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout>>()

  const typing = waiting !== null
  const answers = CHAT[lang]
  const byId = (id: string | null) => answers.find((a) => a.id === id)
  const asked = new Set(messages.flatMap((m) => ('answerId' in m ? [m.answerId] : [])))
  const suggestions = SUGGESTED_IDS.filter((id) => !asked.has(id))

  useEffect(() => () => clearTimeout(timerRef.current), [])

  // Scroll the conversation only, never the page
  useEffect(() => {
    const log = logRef.current
    if (log) log.scrollTop = log.scrollHeight
  }, [messages, waiting])

  const ask = (question: Message, answerId: string | null) => {
    if (typing) return
    // Two sentences for the first question, then a single one to keep the pace
    const steps = messages.length === 0 ? 2 : 1
    setMessages((prev) => [...prev, question])

    const play = (step: number) => {
      if (step === steps) {
        setMessages((prev) => [...prev, { from: 'margaux', answerId }])
        setWaiting(null)
        return
      }
      setWaiting({ answerId, step })
      timerRef.current = setTimeout(() => play(step + 1), WAITING_STEP_MS)
    }
    play(0)
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const text = input.trim()
    if (!text || typing) return
    ask({ from: 'visitor', text }, findAnswerId(text, lang))
    setInput('')
  }

  const reset = () => {
    clearTimeout(timerRef.current)
    setWaiting(null)
    setMessages([])
  }

  return (
    <section aria-label={t.chat.title} className="rounded-3xl border border-border bg-bg-card shadow-glow p-5 sm:p-8">
      <div className="flex items-center gap-3 border-b border-border pb-4">
        <Image src="/margaux.png" alt="" width={40} height={40} className="rounded-full object-cover" />
        <div>
          <p className="text-sm font-semibold text-text">{t.chat.title}</p>
          <p className="text-xs text-text/60">{t.chat.note}</p>
        </div>
        {messages.length > 0 && (
          <button
            type="button"
            onClick={reset}
            className="ml-auto rounded-full px-3 py-2 text-xs text-text/60 hover:text-text hover:bg-surface transition-colors"
          >
            {t.chat.reset}
          </button>
        )}
      </div>

      <div className="max-w-3xl mx-auto">
        <div
          ref={logRef}
          role="log"
          tabIndex={0}
          aria-label={t.chat.title}
          className="h-44 overflow-y-auto overscroll-contain py-5 flex flex-col gap-5 text-base leading-relaxed text-text"
        >
          <p>{t.chat.greeting}</p>
          {messages.map((message, i) => {
            if (message.from === 'visitor') {
              return (
                <p key={i} className="self-end max-w-[85%] rounded-2xl bg-surface px-4 py-2">
                  {'text' in message ? message.text : byId(message.answerId)?.question}
                </p>
              )
            }
            const answer = byId(message.answerId)
            const link = answer ? answer.link : { label: t.bookCall, href: BOOKING_URL }
            return (
              <div key={i}>
                <p>{answer?.answer ?? t.chat.fallback}</p>
                {link && <AnswerLink {...link} />}
              </div>
            )
          })}
          {waiting && (
            <p className="flex items-center gap-3 text-text/60">
              <TypingDots />
              <span key={waiting.step} className="motion-safe:animate-fade-up">
                {(byId(waiting.answerId)?.waiting ?? FALLBACK_WAITING[lang])[waiting.step]}
              </span>
            </p>
          )}
        </div>

        <form onSubmit={onSubmit} className="relative">
          <label htmlFor="hero-chat-input" className="sr-only">{t.chat.inputLabel}</label>
          <input
            id="hero-chat-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.chat.placeholder}
            autoComplete="off"
            maxLength={200}
            className="w-full rounded-full border border-border bg-bg py-4 pl-5 pr-16 text-base text-text placeholder:text-text/50 focus:outline-none focus:border-accent"
          />
          <button
            type="submit"
            aria-label={t.chat.send}
            disabled={!input.trim() || typing}
            className="absolute right-2 top-1/2 -translate-y-1/2 grid place-items-center w-11 h-11 rounded-full bg-accent text-bg transition-opacity disabled:opacity-40"
          >
            <svg width="16" height="16" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M7 12V2M2 7l5-5 5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </form>

        <div className="mt-4 flex flex-wrap gap-2">
          {suggestions.map((id) => (
            <button
              key={id}
              type="button"
              disabled={typing}
              onClick={() => ask({ from: 'visitor', answerId: id }, id)}
              className="rounded-full border border-border px-4 py-2 text-sm text-text/80 transition-colors hover:border-accent/50 hover:text-text"
            >
              {byId(id)?.question}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
