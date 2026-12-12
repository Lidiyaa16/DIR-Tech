import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex select-none items-center', className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/dir-technologies-logo-light.png"
        alt="Dir Technologies PLC"
        width={220}
        height={56}
        decoding="async"
        className="h-9 w-auto max-w-[150px] object-contain dark:hidden sm:h-11 sm:max-w-[190px] md:h-12 md:max-w-[210px]"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/dir-technologies-logo-transparent.png"
        alt="Dir Technologies PLC"
        width={220}
        height={56}
        decoding="async"
        className="hidden h-9 w-auto max-w-[150px] object-contain dark:block sm:h-11 sm:max-w-[190px] md:h-12 md:max-w-[210px]"
      />
    </span>
  )
}
