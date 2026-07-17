'use client'

import { useEffect } from 'react'
import { trackTelClick, trackFileDownload } from '@/lib/analytics'

/**
 * Site-wide conversion listeners. Mounted once in the root layout, it uses a
 * single delegated click handler to capture EVERY click-to-call and file
 * download across the site — no need to wire each individual link.
 * (Form submits and tool completions are tracked explicitly at their sources.)
 */
export function AnalyticsEvents() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const anchor = (e.target as HTMLElement | null)?.closest('a')
      if (!anchor) return
      const href = anchor.getAttribute('href') || ''
      if (href.startsWith('tel:')) {
        trackTelClick(href.slice(4))
      } else if (href.endsWith('.pdf') || href.startsWith('/downloads/')) {
        trackFileDownload(href)
      }
    }
    // capture phase so it still fires if a handler stops propagation
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  return null
}
