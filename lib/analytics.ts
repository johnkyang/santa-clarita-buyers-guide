/**
 * Conversion event tracking.
 *
 * Fans each event out to (a) window.dataLayer (GTM / GA4 config listen here),
 * (b) gtag directly if present, and (c) the Meta Pixel if present. Every path
 * is a safe no-op when the tag isn't loaded (no IDs configured), so these calls
 * are harmless before GA4/Pixel env vars are set — they simply start reporting
 * once IDs exist.
 *
 * GA4 event names use the recommended conventions (`generate_lead`,
 * `file_download`); custom ones (`tool_complete`, `tel_click`) are plain snake_case.
 */

type Params = Record<string, string | number | boolean | undefined>

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    fbq?: (...args: unknown[]) => void
  }
}

function toGA(eventName: string, params: Params = {}): void {
  if (typeof window === 'undefined') return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event: eventName, ...params })
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params)
  }
}

// standard=true uses a predefined Meta Pixel event (track); otherwise trackCustom.
function toPixel(eventName: string, params: Params = {}, standard = false): void {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') return
  window.fbq(standard ? 'track' : 'trackCustom', eventName, params)
}

/** A lead was captured (form submit / email gate). */
export function trackLead(params: { source: string } & Params): void {
  toGA('generate_lead', params)
  toPixel('Lead', { content_name: params.source }, true)
}

/** A self-serve tool produced a result (calculator / quiz / eligibility checker). */
export function trackToolComplete(tool: string, params: Params = {}): void {
  toGA('tool_complete', { tool, ...params })
  toPixel('ToolComplete', { tool, ...params })
}

/** A click-to-call link was clicked. */
export function trackTelClick(phoneNumber: string): void {
  toGA('tel_click', { phone_number: phoneNumber })
  toPixel('Contact', { method: 'phone' }, true)
}

/** A downloadable asset (PDF / worksheet) was opened. */
export function trackFileDownload(fileName: string): void {
  toGA('file_download', { file_name: fileName })
  toPixel('Download', { content_name: fileName })
}
