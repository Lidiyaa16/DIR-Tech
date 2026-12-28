'use client'

import { useEffect, useRef } from 'react'
import { usePathname, useRouter } from 'next/navigation'

type PendingTransition = {
  pathname: string
  resolve: () => void
  timeout: number
}

type PendingHash = {
  pathname: string
  hash: string
}

export function PageTransitions() {
  const pathname = usePathname() || '/'
  const router = useRouter()
  const pathnameRef = useRef(pathname)
  const pendingRef = useRef<PendingTransition | null>(null)
  const pendingHashRef = useRef<PendingHash | null>(null)
  const previousPathnameRef = useRef(pathname)
  const fallbackTimeoutRef = useRef<number | null>(null)

  useEffect(() => {
    pathnameRef.current = pathname
  }, [pathname])

  useEffect(() => {
    let hashTimeout = 0
    const pendingHash = pendingHashRef.current
    if (pendingHash?.pathname === pathname) {
      const target = document.getElementById(pendingHash.hash.slice(1))
      if (target) {
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        const delay = hasViewTransitionApi() && !reducedMotion ? 650 : 50
        hashTimeout = window.setTimeout(() => {
          target.scrollIntoView({
            behavior: reducedMotion ? 'auto' : 'smooth',
            block: 'start',
          })
        }, delay)
      }
      pendingHashRef.current = null
    }

    const pending = pendingRef.current
    if (pending?.pathname === pathname) {
      window.clearTimeout(pending.timeout)
      pending.resolve()
      pendingRef.current = null
    }

    return () => window.clearTimeout(hashTimeout)
  }, [pathname])

  useEffect(() => {
    if (previousPathnameRef.current === pathname) return
    previousPathnameRef.current = pathname

    if (hasViewTransitionApi() && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    document.documentElement.classList.add('view-transition-fallback')
    if (fallbackTimeoutRef.current !== null) window.clearTimeout(fallbackTimeoutRef.current)
    fallbackTimeoutRef.current = window.setTimeout(() => {
      document.documentElement.classList.remove('view-transition-fallback')
      fallbackTimeoutRef.current = null
    }, 400)

    return () => {
      if (fallbackTimeoutRef.current !== null) {
        window.clearTimeout(fallbackTimeoutRef.current)
        fallbackTimeoutRef.current = null
      }
    }
  }, [pathname])

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const beginTransition = (targetPathname: string, update: () => void, hash = '') => {
      pendingHashRef.current = hash ? { pathname: targetPathname, hash } : null

      if (reducedMotion.matches || !hasViewTransitionApi()) {
        update()
        return
      }

      const routeReady = new Promise<void>((resolve) => {
        const timeout = window.setTimeout(() => {
          if (pendingRef.current?.resolve === resolve) pendingRef.current = null
          resolve()
        }, 2000)
        pendingRef.current = { pathname: targetPathname, resolve, timeout }
      })

      document.startViewTransition(async () => {
        update()
        await routeReady
      })
    }

    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return
      }

      const target = event.target
      if (!(target instanceof Element)) return
      const anchor = target.closest('a[href]')
      if (!(anchor instanceof HTMLAnchorElement)) return
      if (anchor.target && anchor.target !== '_self') return
      if (anchor.hasAttribute('download')) return

      const destination = new URL(anchor.href, window.location.href)
      if (destination.origin !== window.location.origin) return
      if (destination.pathname === pathnameRef.current) return

      event.preventDefault()
      beginTransition(
        destination.pathname,
        () =>
          router.push(`${destination.pathname}${destination.search}${destination.hash}`, {
            scroll: !destination.hash,
          }),
        destination.hash,
      )
    }

    const onPopState = () => {
      const targetPathname = window.location.pathname
      if (targetPathname === pathnameRef.current) return
      beginTransition(targetPathname, () => {}, window.location.hash)
    }

    document.addEventListener('click', onClick, true)
    window.addEventListener('popstate', onPopState, true)

    return () => {
      document.removeEventListener('click', onClick, true)
      window.removeEventListener('popstate', onPopState, true)
      if (pendingRef.current) {
        window.clearTimeout(pendingRef.current.timeout)
        pendingRef.current.resolve()
        pendingRef.current = null
      }
    }
  }, [router])

  return null
}

function hasViewTransitionApi() {
  return typeof Reflect.get(document, 'startViewTransition') === 'function'
}
