import { defineType, defineField } from 'sanity'
import { textLength } from '../../../lib/sanity/schemas/objects/richText'
import { toPlainText } from '../../../lib/richText'

export const testimonialsCtaBanner = defineType({
  name: 'testimonialsCtaBanner',
  title: 'Call to Action Banner',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'richHeading',
      validation: r => r.required().custom(textLength()),
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'richText',
      description: 'Optional. Supporting paragraph shown beneath the heading.',
    }),
    defineField({
      name: 'primaryCta',
      title: 'Primary Button',
      type: 'cta',
      description: 'Optional. Main action button (e.g. "Book a Consultation")',
    }),
    defineField({
      name: 'secondaryCta',
      title: 'Secondary Button',
      type: 'cta',
      description: 'Optional. Second button shown alongside the primary.',
    }),
  ],
  preview: {
    select: { title: 'heading' },
    prepare: ({ title }) => ({ title: toPlainText(title) || 'Call to Action Banner', subtitle: 'Call to Action Banner Section' }),
  },
})
