import Link from 'next/link'
import { BadgeCheck } from 'lucide-react'
import { johnYang } from '@/data/authors'

/**
 * Visible "Reviewed by" trust block for YMYL (mortgage/financial) pages.
 * Shows the reviewer's name, license credential, and lender affiliation
 * (disclosed for transparency), linking to the full bio on /about.
 * Pair with <ArticleSchema reviewedBy /> so the visible content matches schema.
 */
export function ReviewerByline({ className = '' }: { className?: string }) {
  const r = johnYang
  const initials = r.name.split(' ').map((w) => w[0]).join('')

  return (
    <div
      className={`flex items-start gap-4 rounded-xl border border-gray-200 bg-white/60 p-4 ${className}`}
    >
      <div
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-700 text-sm font-bold text-white"
        aria-hidden="true"
      >
        {initials}
      </div>
      <div className="text-sm leading-relaxed">
        <div className="flex items-center gap-1.5 font-semibold text-gray-900">
          <BadgeCheck className="h-4 w-4 text-navy-700" aria-hidden="true" />
          Reviewed by {r.name}
        </div>
        <div className="text-gray-600">
          {r.credentialLabel} · {r.company}
        </div>
        <Link
          href={r.profileUrl}
          className="mt-1 inline-block font-medium text-navy-700 underline underline-offset-2 hover:text-navy-800"
        >
          About the reviewer
        </Link>
      </div>
    </div>
  )
}
