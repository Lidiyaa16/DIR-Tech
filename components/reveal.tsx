'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.96) return

    setHidden(true)

    const fallback = window.setTimeout(() => setHidden(false), 1200)
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHidden(false)
          window.clearTimeout(fallback)
          observer.disconnect()
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -16px 0px' },
    )
    observer.observe(el)

    return () => {
      window.clearTimeout(fallback)
      observer.disconnect()
    }
  }, [])

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${Math.min(delay, 160)}ms` }}
      className={cn(
        'transition-all duration-500 ease-out motion-reduce:transition-none',
        hidden
          ? 'translate-y-4 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100'
          : 'translate-y-0 opacity-100',
        className,
      )}
    >
      {children}
    </div>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
  className,
  align = 'center',
}: {
  eyebrow: string
  title: string
  sub?: string
  className?: string
  align?: 'center' | 'left'
}) {
  return (
    <Reveal className={cn(align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left', className)}>
      <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-primary dark:border-primary/30 dark:bg-primary/15">
        <span className="size-1.5 rounded-full bg-gold" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="mt-4 text-balance font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-[2.45rem] lg:leading-[1.16]">
        {title}
      </h2>
      {sub && <p className="mt-4 max-w-[65ch] text-pretty text-base leading-relaxed text-muted-foreground md:text-lg mx-auto">{sub}</p>}
    </Reveal>
  )
}
