'use client'

import { useEffect, useRef, useState } from 'react'
import { AccentHeading } from '@/components/accent-heading'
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
      <p className="site-eyebrow">
        {eyebrow}
      </p>
      <AccentHeading
        as="h2"
        title={title}
        className="mt-4 text-balance font-display text-[clamp(2.25rem,5vw,4rem)] font-black leading-[1.15] text-foreground"
      />
      {sub && <p className="mx-auto mt-5 max-w-[680px] text-pretty text-lg leading-[1.6] text-muted-foreground md:text-xl">{sub}</p>}
    </Reveal>
  )
}
