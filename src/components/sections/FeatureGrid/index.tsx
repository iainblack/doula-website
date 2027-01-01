'use client'

import Link from 'next/link'
import type { FeatureGrid as FeatureGridType } from '@/types/sanity.generated'

export function FeatureGrid({ overline, heading, features }: FeatureGridType) {
  return (
    <section data-testid="feature-grid-section" className="py-10 md:py-16 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-8 md:mb-10">
          {overline && (
            <span className="font-body text-xs tracking-[--tracking-extra-wide] uppercase text-accent font-medium mb-4 block">
              {overline}
            </span>
          )}
          <h2 className="font-heading text-3xl md:text-4xl text-foreground">
            {heading}
          </h2>
        </div>

        {features && features.length > 0 && (
          <div className={`grid grid-cols-1 gap-6 ${features.length === 4 ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}>
            {features.map((feature, i) => (
              <div
                key={i}
                className="group bg-surface-container-lowest p-6 md:p-8 rounded-xl transition-all duration-500 hover:shadow-md"
              >
                {feature.icon && (
                  <span
                    className="material-symbols-outlined text-accent text-4xl mb-4 block"
                    aria-hidden="true"
                  >
                    {feature.icon}
                  </span>
                )}
                <h3 className="font-heading text-2xl text-foreground mb-3">
                  {feature.title}
                </h3>
                {feature.description && (
                  <p className="font-body text-muted mb-6 last:mb-0 leading-relaxed">
                    {feature.description}
                  </p>
                )}
                {feature.linkLabel && feature.linkUrl && (
                  <Link
                    href={feature.linkUrl}
                    className="font-body text-sm font-semibold text-primary flex items-center gap-2 group-hover:gap-4 transition-all"
                  >
                    {feature.linkLabel}
                    <span className="material-symbols-outlined text-sm" aria-hidden="true">
                      arrow_forward
                    </span>
                  </Link>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
