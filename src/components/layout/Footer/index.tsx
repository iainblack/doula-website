import Link from 'next/link'
import { visibleLinks } from '@/lib/features'

interface FooterLink {
  label: string
  url?: string
}

interface FooterData {
  links?: FooterLink[]
  copyright?: string
  vatNumber?: string
  showClasses?: boolean
}

export function Footer({ data }: { data: FooterData | null }) {
  const year = new Date().getFullYear()
  const links = visibleLinks(data?.links, data?.showClasses)

  return (
    <footer className="border-t border-border bg-surface">
      <div className="max-w-[--max-width-content] mx-auto px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {links.length > 0 && (
            <nav className="flex flex-wrap items-center justify-center md:justify-start gap-6">
              {links.map((link, i) =>
                link.url ? (
                  <Link
                    key={`${link.url}-${i}`}
                    href={link.url}
                    className="text-sm text-muted hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                ) : (
                  // Entries without a link are plain text; next/link crashes on an empty href
                  <span key={`text-${i}`} className="text-sm text-muted">
                    {link.label}
                  </span>
                )
              )}
            </nav>
          )}
          <div className="text-sm text-muted text-center md:text-right space-y-1">
            <p>{data?.copyright || `© ${year} All rights reserved.`}</p>
            {data?.vatNumber && <p>VAT ID: {data.vatNumber}</p>}
          </div>
        </div>
      </div>
    </footer>
  )
}
