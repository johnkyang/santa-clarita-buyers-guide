import type { Subdivision } from '@/types/subdivision'

/**
 * Derive a subdivision's overall price RANGE from its per-home-style price
 * ranges (real in-data values), instead of showing a single specific median.
 * This keeps the site presenting ranges rather than point-in-time prices.
 *
 * Handles both data formats found in the content:
 *   "$680,000 – $825,000"  and  "$850K - $1.05M"  (with optional trailing "+").
 * e.g. → "$680K – $2.5M+"
 */
function parseMoney(token: string): number {
  const m = token.replace(/[$,\s+]/g, '').match(/^([\d.]+)([KMkm]?)$/)
  if (!m) return NaN
  let val = parseFloat(m[1])
  const suffix = m[2].toUpperCase()
  if (suffix === 'M') val *= 1_000_000
  else if (suffix === 'K') val *= 1_000
  return val
}

function formatMoney(n: number): string {
  if (n >= 1_000_000) {
    const m = n / 1_000_000
    return `$${m % 1 === 0 ? m.toFixed(0) : m.toFixed(1)}M`
  }
  return `$${Math.round(n / 1000)}K`
}

export function subdivisionPriceRange(subdivision: Subdivision): string {
  let low = Infinity
  let high = -Infinity
  let highPlus = false

  for (const style of subdivision.homeStyles ?? []) {
    const tokens = style.priceRange.match(/\$[\d.,]+[KM]?\+?/gi) ?? []
    const parsed = tokens
      .map((t) => ({ val: parseMoney(t), plus: t.trim().endsWith('+') }))
      .filter((p) => !isNaN(p.val))
    if (!parsed.length) continue

    low = Math.min(low, parsed[0].val)
    const styleHigh = parsed[parsed.length - 1]
    if (styleHigh.val > high) {
      high = styleHigh.val
      highPlus = styleHigh.plus
    } else if (styleHigh.val === high && styleHigh.plus) {
      highPlus = true
    }
  }

  if (!isFinite(low) || !isFinite(high)) return 'Contact for pricing'
  return `${formatMoney(low)} – ${formatMoney(high)}${highPlus ? '+' : ''}`
}
