import Image from 'next/image'
import { urlFor } from '@/lib/sanity/client'
import { ImageCaption } from '@/components/ui/ImageCaption'

interface EditorialBlockProps {
  heading: string
  body: string
  highlightText?: string
  pullQuote?: string
  image?: { image: any; alt: string; caption?: string }
}

export function EditorialBlock({
  heading,
  body,
  highlightText,
  pullQuote,
  image,
}: EditorialBlockProps) {
  const hasImage = !!image?.image?.asset

  return (
    <section data-testid="editorial-block-section" className="pt-4 pb-10 md:pt-6 md:pb-16 bg-surface">
      <div className="max-w-7xl mx-auto px-8">
        {hasImage ? (
          /* With image: 2/3 text + 1/3 image layout */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-2">
              {highlightText && (
                <p className="font-body text-xs tracking-[--tracking-extra-wide] uppercase text-accent font-medium mb-6">
                  {highlightText}
                </p>
              )}
              <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-6 leading-tight">
                {heading}
              </h2>
              <p className="font-body text-on-surface-variant leading-relaxed text-lg text-muted">
                {body}
              </p>
              {pullQuote && (
                <blockquote className="mt-8 pl-6 border-l-2 border-accent">
                  <p className="font-heading text-xl text-foreground italic leading-snug">
                    &ldquo;{pullQuote}&rdquo;
                  </p>
                </blockquote>
              )}
            </div>
            <figure>
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden">
                {image?.image?.asset && (
                  <Image
                    src={urlFor(image.image).url()}
                    alt={image.alt ?? ''}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 427px"
                  />
                )}
              </div>
              <ImageCaption caption={image?.caption} />
            </figure>
          </div>
        ) : (
          /* Without image: centered editorial layout */
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
            {highlightText && (
              <p className="font-body text-xs tracking-[--tracking-extra-wide] uppercase text-accent font-medium mb-6">
                {highlightText}
              </p>
            )}
            <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-6">
              {heading}
            </h2>
            <p className="font-body text-muted leading-relaxed text-lg">
              {body}
            </p>
            {pullQuote && (
              <blockquote className="mt-8 italic font-heading text-xl text-foreground">
                &ldquo;{pullQuote}&rdquo;
              </blockquote>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
