import { cn } from '@/lib/utils'

export function LogoMark({ className }: { className?: string }) {
  return (
    <span className={cn('relative h-10 shrink-0', className)} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/dir-technologies-logo-light.png" alt="" className="h-full w-auto object-contain dark:hidden" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/dir-technologies-logo-transparent.png" alt="" className="hidden h-full w-auto object-contain dark:block" />
    </span>
  )
}

export function Logo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <span className={cn('inline-flex select-none items-center', className)} role="img" aria-label="Dir Technologies PLC">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/dir-technologies-logo-light.png"
        alt="Dir Technologies PLC"
        className={cn('h-9 w-auto max-w-[150px] object-contain dark:hidden sm:h-11 sm:max-w-[190px] md:h-14 md:max-w-[220px]', inverted && 'dark:hidden')}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/dir-technologies-logo-transparent.png"
        alt="Dir Technologies PLC"
        className={cn('hidden h-9 w-auto max-w-[150px] object-contain dark:block sm:h-11 sm:max-w-[190px] md:h-14 md:max-w-[220px]', inverted && 'dark:block')}
      />
      <span className="sr-only">Dir Technologies PLC</span>
    </span>
  )
}
