'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

type Point = { x: number; y: number }
type Rgb = { r: number; g: number; b: number }
type ThemeColors = { web: Rgb; gold: Rgb }
type PointerState = {
  x: number
  y: number
  target: number
  current: number
}
type LightPoint = {
  thread: number
  duration: number
  phase: number
  gold: boolean
}
type WebLayout = {
  center: Point
  maxRadius: number
  spokeAngles: number[]
  ringRadii: number[]
  ringPoints: Point[][][]
  lights: LightPoint[]
}

const DESKTOP_SPOKES = 18
const DESKTOP_RINGS = 9
const MOBILE_SPOKES = 12
const MOBILE_RINGS = 6
const POINTER_RADIUS = 140
const INTRO_DURATION = 1800

function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value))
}

function easeOutCubic(value: number) {
  return 1 - Math.pow(1 - value, 3)
}

function mulberry32(seed: number) {
  return () => {
    let value = (seed += 0x6d2b79f5)
    value = Math.imul(value ^ (value >>> 15), value | 1)
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61)
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296
  }
}

function parseCssColor(value: string): Rgb | null {
  const trimmed = value.trim()
  if (trimmed.startsWith('#')) {
    const hex = trimmed.slice(1)
    const expanded =
      hex.length === 3 || hex.length === 4
        ? hex
            .slice(0, 3)
            .split('')
            .map((character) => character + character)
            .join('')
        : hex.slice(0, 6)
    if (expanded.length !== 6) return null
    return {
      r: Number.parseInt(expanded.slice(0, 2), 16),
      g: Number.parseInt(expanded.slice(2, 4), 16),
      b: Number.parseInt(expanded.slice(4, 6), 16),
    }
  }

  const rgb = trimmed.match(/^rgba?\(([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i)
  if (!rgb) return null
  return { r: Number(rgb[1]), g: Number(rgb[2]), b: Number(rgb[3]) }
}

function rgba(color: Rgb, alpha: number) {
  return `rgba(${color.r}, ${color.g}, ${color.b}, ${alpha})`
}

function lerp(a: number, b: number, amount: number) {
  return a + (b - a) * amount
}

function lerpPoint(a: Point, b: Point, amount: number): Point {
  return { x: lerp(a.x, b.x, amount), y: lerp(a.y, b.y, amount) }
}

function quadraticPoint(a: Point, control: Point, b: Point, amount: number): Point {
  const first = lerpPoint(a, control, amount)
  const second = lerpPoint(control, b, amount)
  return lerpPoint(first, second, amount)
}

function pointDistance(a: Point, b: Point) {
  return Math.hypot(a.x - b.x, a.y - b.y)
}

function createLayout(width: number, height: number, mobile: boolean): WebLayout {
  const random = mulberry32(20261226)
  const spokeCount = mobile ? MOBILE_SPOKES : DESKTOP_SPOKES
  const ringCount = mobile ? MOBILE_RINGS : DESKTOP_RINGS
  const center = {
    x: width * (mobile ? 0.84 : 0.72),
    y: height * (mobile ? 0.25 : 0.38),
  }
  const maxRadius = Math.hypot(width, height) * (mobile ? 0.82 : 1.08)
  const spokeAngles = Array.from({ length: spokeCount }, (_, index) => {
    const base = (index / spokeCount) * Math.PI * 2
    return base + (random() - 0.5) * 0.055
  })

  const ringRadii = Array.from({ length: ringCount }, (_, index) => {
    const ratio = index / Math.max(1, ringCount - 1)
    return maxRadius * (0.055 + Math.pow(ratio, 1.32) * 0.94)
  })

  const ringPoints = ringRadii.map((radius, ringIndex) =>
    spokeAngles.map((angle, spokeIndex) => {
      const jitter = 1 + (random() - 0.5) * 0.045
      const angleJitter = angle + (random() - 0.5) * 0.018
      const pointRadius = radius * jitter
      return [
        {
          x: center.x + Math.cos(angleJitter) * pointRadius,
          y: center.y + Math.sin(angleJitter) * pointRadius,
        },
        {
          x: center.x + Math.cos(angleJitter) * pointRadius * (1 + (ringIndex % 2 ? 0.012 : -0.008)),
          y: center.y + Math.sin(angleJitter) * pointRadius * (1 + (spokeIndex % 2 ? 0.009 : -0.006)),
        },
      ]
    }),
  )

  const lights = Array.from({ length: 6 }, (_, index) => ({
    thread: Math.floor(random() * spokeCount),
    duration: 4 + random() * 3,
    phase: random(),
    gold: index < 2,
  }))

  return { center, maxRadius, spokeAngles, ringRadii, ringPoints, lights }
}

function textFade(point: Point, width: number, height: number, mobile: boolean) {
  if (mobile) {
    return point.x < width * 0.78 && point.y < height * 0.62 ? 0.08 : 1
  }
  return point.x < width * 0.58 && point.y > height * 0.12 && point.y < height * 0.72 ? 0.08 : 1
}

function edgeAlpha(point: Point, layout: WebLayout) {
  const distance = pointDistance(point, layout.center)
  const edge = clamp(1 - distance / layout.maxRadius)
  return 0.35 * Math.pow(edge, 1.25)
}

function bendPoint(point: Point, pointer: PointerState | null, influence: number) {
  if (!pointer || influence < 0.01) return point
  const dx = pointer.x - point.x
  const dy = pointer.y - point.y
  const distance = Math.hypot(dx, dy)
  if (distance === 0 || distance > POINTER_RADIUS) return point
  const bend = (1 - distance / POINTER_RADIUS) * 10 * influence
  return {
    x: point.x + (dx / distance) * bend,
    y: point.y + (dy / distance) * bend,
  }
}

function drawCurve(
  context: CanvasRenderingContext2D,
  start: Point,
  control: Point,
  end: Point,
  color: Rgb,
  alpha: number,
  pointer: PointerState | null,
  influence: number,
  width: number,
  height: number,
  mobile: boolean,
) {
  const middle = quadraticPoint(start, control, end, 0.5)
  const pointerDistance = pointer ? pointDistance(middle, pointer) : Infinity
  const pointerBoost = pointerDistance < POINTER_RADIUS ? 1 + (1 - pointerDistance / POINTER_RADIUS) * 0.7 : 1
  const controlPoint = bendPoint(control, pointer, influence)

  context.beginPath()
  context.moveTo(start.x, start.y)
  context.quadraticCurveTo(controlPoint.x, controlPoint.y, end.x, end.y)
  context.lineWidth = pointerDistance < POINTER_RADIUS ? 1.35 : 1
  context.strokeStyle = rgba(color, alpha * textFade(middle, width, height, mobile) * pointerBoost)
  context.stroke()
}

function drawGlow(
  context: CanvasRenderingContext2D,
  layout: WebLayout,
  web: Rgb,
  width: number,
  height: number,
) {
  const radius = Math.max(width, height) * 0.34
  const gradient = context.createRadialGradient(
    layout.center.x,
    layout.center.y,
    0,
    layout.center.x,
    layout.center.y,
    radius,
  )
  gradient.addColorStop(0, rgba(web, 0.19))
  gradient.addColorStop(0.42, rgba(web, 0.07))
  gradient.addColorStop(1, rgba(web, 0))
  context.fillStyle = gradient
  context.fillRect(0, 0, width, height)
}

function drawSpokes(
  context: CanvasRenderingContext2D,
  layout: WebLayout,
  elapsed: number,
  web: Rgb,
  pointer: PointerState | null,
  influence: number,
  width: number,
  height: number,
  mobile: boolean,
) {
  const steps = 28

  layout.spokeAngles.forEach((angle, spokeIndex) => {
    const progress = easeOutCubic(clamp((elapsed - spokeIndex * 12) / 900))
    const end = {
      x: layout.center.x + Math.cos(angle) * layout.maxRadius * progress,
      y: layout.center.y + Math.sin(angle) * layout.maxRadius * progress,
    }

    for (let step = 0; step < steps; step += 1) {
      const start = lerpPoint(layout.center, end, step / steps)
      const next = lerpPoint(layout.center, end, (step + 1) / steps)
      const middle = lerpPoint(start, next, 0.5)
      drawCurve(
        context,
        start,
        middle,
        next,
        web,
        edgeAlpha(middle, layout),
        pointer,
        influence,
        width,
        height,
        mobile,
      )
    }
  })
}

function drawRing(
  context: CanvasRenderingContext2D,
  layout: WebLayout,
  ringIndex: number,
  progress: number,
  web: Rgb,
  pointer: PointerState | null,
  influence: number,
  width: number,
  height: number,
  mobile: boolean,
) {
  const points = layout.ringPoints[ringIndex]
  const segmentProgress = progress * points.length

  points.forEach((pair, segmentIndex) => {
    const partial = clamp(segmentProgress - segmentIndex)
    if (partial <= 0) return

    const start = pair[0]
    const end = points[(segmentIndex + 1) % points.length][0]
    const middle = lerpPoint(start, end, 0.5)
    const towardCenter = {
      x: layout.center.x - middle.x,
      y: layout.center.y - middle.y,
    }
    const towardCenterLength = Math.hypot(towardCenter.x, towardCenter.y) || 1
    const sag = layout.ringRadii[ringIndex] * 0.022
    const control = {
      x: middle.x + (towardCenter.x / towardCenterLength) * sag,
      y: middle.y + (towardCenter.y / towardCenterLength) * sag,
    }
    const partialControl = lerpPoint(start, control, partial)
    const partialEnd = quadraticPoint(start, control, end, partial)

    drawCurve(
      context,
      start,
      partialControl,
      partialEnd,
      web,
      edgeAlpha(lerpPoint(start, partialEnd, 0.5), layout),
      pointer,
      influence,
      width,
      height,
      mobile,
    )
  })
}

function drawRings(
  context: CanvasRenderingContext2D,
  layout: WebLayout,
  elapsed: number,
  web: Rgb,
  pointer: PointerState | null,
  influence: number,
  width: number,
  height: number,
  mobile: boolean,
) {
  const ringProgress = clamp((elapsed - 900) / 900)
  const ringIndexProgress = ringProgress * layout.ringRadii.length

  layout.ringRadii.forEach((_, ringIndex) => {
    const progress = clamp(ringIndexProgress - ringIndex)
    if (progress <= 0) return
    drawRing(
      context,
      layout,
      ringIndex,
      progress,
      web,
      pointer,
      influence,
      width,
      height,
      mobile,
    )
  })
}

function drawLights(
  context: CanvasRenderingContext2D,
  layout: WebLayout,
  elapsed: number,
  colors: ThemeColors,
) {
  if (elapsed < INTRO_DURATION) return
  const appear = clamp((elapsed - INTRO_DURATION) / 300)

  layout.lights.forEach((light) => {
    const progress = ((elapsed / 1000) / light.duration + light.phase) % 1
    const angle = layout.spokeAngles[light.thread]
    const point = {
      x: layout.center.x + Math.cos(angle) * layout.maxRadius * progress,
      y: layout.center.y + Math.sin(angle) * layout.maxRadius * progress,
    }
    const color = light.gold ? colors.gold : colors.web

    context.save()
    context.shadowBlur = 10
    context.shadowColor = rgba(color, 0.62)
    context.fillStyle = rgba(color, appear)
    context.beginPath()
    context.arc(point.x, point.y, light.gold ? 2.2 : 1.8, 0, Math.PI * 2)
    context.fill()
    context.restore()
  })
}

function drawFrame(
  context: CanvasRenderingContext2D,
  layout: WebLayout,
  elapsed: number,
  colors: ThemeColors,
  pointer: PointerState,
  width: number,
  height: number,
  mobile: boolean,
  showLights: boolean,
) {
  context.clearRect(0, 0, width, height)
  drawGlow(context, layout, colors.web, width, height)
  drawSpokes(context, layout, elapsed, colors.web, pointer.current > 0.01 ? pointer : null, pointer.current, width, height, mobile)
  drawRings(context, layout, elapsed, colors.web, pointer.current > 0.01 ? pointer : null, pointer.current, width, height, mobile)
  if (showLights) drawLights(context, layout, elapsed, colors)
}

export function WebPattern({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    let width = 0
    let height = 0
    let layout: WebLayout | null = null
    let colors: ThemeColors | null = null
    let elapsed = 0
    let lastFrame = 0
    let animationFrame = 0
    let running = false
    let visible = true
    let hidden = document.hidden
    let reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const pointerFine = window.matchMedia('(pointer: fine)').matches
    let pointerTimeout = 0
    const pointer: PointerState = { x: 0, y: 0, target: 0, current: 0 }

    const readColors = () => {
      const styles = getComputedStyle(document.documentElement)
      const web = parseCssColor(styles.getPropertyValue('--web'))
      const gold = parseCssColor(styles.getPropertyValue('--gold'))
      return web && gold ? { web, gold } : null
    }

    const render = () => {
      if (!layout || !colors) return
      pointer.current += (pointer.target - pointer.current) * 0.12
      const mobile = width < 768
      drawFrame(
        context,
        layout,
        reduced ? INTRO_DURATION : elapsed,
        colors,
        pointer,
        width,
        height,
        mobile,
        !reduced,
      )
    }

    const stop = () => {
      running = false
      lastFrame = 0
      if (animationFrame) cancelAnimationFrame(animationFrame)
      animationFrame = 0
    }

    const loop = (now: number) => {
      if (!running) return
      if (lastFrame) elapsed += now - lastFrame
      lastFrame = now
      render()
      animationFrame = requestAnimationFrame(loop)
    }

    const start = () => {
      if (running || reduced || !visible || hidden) return
      running = true
      lastFrame = performance.now()
      animationFrame = requestAnimationFrame(loop)
    }

    const sync = () => {
      if (reduced || !visible || hidden) {
        stop()
        render()
      } else {
        start()
      }
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      width = rect.width
      height = rect.height
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      layout = createLayout(width, height, width < 768)
      render()
    }

    const onPointerMove = (event: PointerEvent) => {
      if (!pointerFine || event.pointerType === 'touch') return
      const rect = canvas.getBoundingClientRect()
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
      pointer.target = 1
      window.clearTimeout(pointerTimeout)
      pointerTimeout = window.setTimeout(() => {
        pointer.target = 0
      }, 140)
    }

    const onVisibilityChange = () => {
      hidden = document.hidden
      sync()
    }

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onMotionChange = () => {
      reduced = motionQuery.matches
      sync()
    }

    const themeObserver = new MutationObserver(() => {
      colors = readColors()
      render()
    })
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'style'],
    })

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        sync()
      },
      { rootMargin: '120px' },
    )
    intersectionObserver.observe(canvas)

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)

    colors = readColors()
    resize()
    motionQuery.addEventListener('change', onMotionChange)
    document.addEventListener('visibilitychange', onVisibilityChange)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    sync()

    return () => {
      stop()
      window.clearTimeout(pointerTimeout)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      themeObserver.disconnect()
      motionQuery.removeEventListener('change', onMotionChange)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      tabIndex={-1}
      className={cn('pointer-events-none h-full w-full', className)}
    />
  )
}
