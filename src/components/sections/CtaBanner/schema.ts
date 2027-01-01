import { defineType, defineField } from 'sanity'
import { textLength } from '../../../lib/sanity/schemas/objects/richText'
import { toPlainText } from '../../../lib/richText'

export const ctaBanner = defineType({
  name: 'ctaBanner',
  title: 'Call to Action Banner',
  type: 'object',
  fields: [
    defineField({
      name: 'image',
      title: 'Image',
      type: 'imageWithAlt',
      description: 'Optional. When provided, the image appears to the left of the text.',
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'richHeading',
      validation: r => r.required().custom(textLength(100)),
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
