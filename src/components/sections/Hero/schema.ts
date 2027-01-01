import { defineType, defineField } from 'sanity'
import { textLength } from '../../../lib/sanity/schemas/objects/richText'
import { toPlainText } from '../../../lib/richText'

export const hero = defineType({
  name: 'hero',
  title: 'Hero',
  type: 'object',
  fields: [
    defineField({
      name: 'overline',
      title: 'Overline',
      type: 'string',
      description: 'Optional. Small label above the headline (e.g. "Birth Doula & Postpartum Support")',
    }),
    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'richHeading',
      validation: r => r.required().custom(textLength(100)),
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'richText',
      description: 'Optional. Supporting paragraph shown beneath the headline.',
    }),
    defineField({
      // Replaced by the italic button on the heading. Hidden, and only read for
      // headings that scripts/convert-rich-text.mjs has not converted yet.
      name: 'headlineEmphasis',
      title: 'Headline Italic Phrase',
      type: 'string',
      hidden: true,
    }),
    defineField({
      name: 'image',
      title: 'Main Image',
      type: 'imageWithAlt',
      description: 'Optional. When provided, the layout shifts to text on the left and image on the right.',
    }),
    defineField({
      name: 'accentImage',
      title: 'Accent Image',
      type: 'imageWithAlt',
      description: 'Optional. Smaller overlapping image shown at bottom-left of the main image (desktop only).',
    }),
    defineField({
      name: 'primaryCta',
      title: 'Primary Button',
      type: 'cta',
      description: 'Optional. Main action button shown in the hero (e.g. "Book a Consultation")',
    }),
    defineField({
      name: 'secondaryCta',
      title: 'Secondary Button',
      type: 'cta',
      description: 'Optional. Second button shown alongside the primary button.',
    }),
    defineField({
      name: 'compact',
      title: 'Compact Layout',
      type: 'boolean',
      description: 'Use for interior pages (e.g. Services, About). Shows a shorter text-only header with no background strip or full-height layout.',
      initialValue: false,
    }),
  ],
  preview: {
    select: { title: 'headline' },
    prepare: ({ title }) => ({ title: toPlainText(title) || 'Hero', subtitle: 'Hero Section' }),
  },
})
