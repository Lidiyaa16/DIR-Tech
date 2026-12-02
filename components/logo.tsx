import { cn } from '@/lib/utils'

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={cn('size-10 shrink-0', className)}>
      <defs>
        <linearGradient id="dir-violet" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#6D3ED6" />
        </linearGradient>
        <linearGradient id="dir-gold" x1="6" y1="6" x2="42" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E0B85C" />
          <stop offset="100%" stopColor="#C9A24B" />
        </linearGradient>
      </defs>
      <path d="M8 6h14c11 0 20 8.1 20 18s-9 18-20 18H8a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" fill="url(#dir-violet)" />
      <path d="M8 6h14c11 0 20 8.1 20 18H24c0-5-3.4-8.5-8.5-8.5H6V8a2 2 0 0 1 2-2z" fill="url(#dir-gold)" />
      <path d="M14 15.5h4.5c4.7 0 8.5 3.8 8.5 8.5s-3.8 8.5-8.5 8.5H14v-17z" className="fill-background" />
      <circle cx="19" cy="24" r="2.2" fill="#C9A24B" />
    </svg>
  )
}

export function Logo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <LogoMark />
      <span className="flex items-center gap-2.5 leading-none">
        <span
          className={cn(
            'relative font-display text-xl font-extrabold tracking-tight',
            inverted ? 'text-white' : 'text-foreground',
          )}
        >
          Dir
          <WebIcon className="absolute -right-2 -top-1.5 size-2.5 text-gold" />
        </span>
        <span className="h-7 w-px bg-gold/75" aria-hidden="true" />
        <span
          className={cn(
            'text-[10.5px] font-semibold uppercase leading-[1.2] tracking-[0.14em]',
            inverted ? 'text-white/80' : 'text-foreground/75',
          )}
        >
          Technologies
          <br />
          PLC
        </span>
      </span>
      <span className="sr-only">Dir Technologies PLC</span>
    </span>
  )
}

function WebIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" className={className}>
      <path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="9" />
    </svg>
  )
}
