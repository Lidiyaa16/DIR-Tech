import { cn } from '@/lib/utils'

const SPOKES = 12
const RINGS = [60, 120, 180, 240, 300, 360]

function ringPoints(r: number) {
  return Array.from({ length: SPOKES }, (_, i) => {
    const a = (i / SPOKES) * Math.PI * 2
    return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`
  }).join(' ')
}

export function WebPattern({ className }: { className?: string }) {
  return (
    <svg
      viewBox="-400 -400 800 800"
      aria-hidden="true"
      className={cn('pointer-events-none absolute text-primary', className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      {Array.from({ length: SPOKES }, (_, i) => {
        const a = (i / SPOKES) * Math.PI * 2
        return <line key={i} x1="0" y1="0" x2={(Math.cos(a) * 400).toFixed(1)} y2={(Math.sin(a) * 400).toFixed(1)} />
      })}
      {RINGS.map((r) => (
        <polygon key={r} points={ringPoints(r)} />
      ))}
    </svg>
  )
}
