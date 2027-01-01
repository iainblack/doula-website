import { defineType, defineField } from 'sanity'
import { textLength } from '../../../lib/sanity/schemas/objects/richText'
import { toPlainText } from '../../../lib/richText'

export const heroAbout = defineType({
  name: 'heroAbout',
  title: 'Hero (About)',
  type: 'object',
  fields: [
    defineField({
      name: 'overline',
      title: 'Overline',
      type: 'string',
      description: 'Optional. Small tagline above the headline (e.g. "Warmth • Trust • Intention")',
    }),
    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'richHeading',
      validation: r => r.required().custom(textLength(120)),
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
      validation: (r) => r.required().custom(textLength()),
    }),
    defineField({
      name: 'image',
      title: 'Headshot / Portrait',
      type: 'imageWithAlt',
      description: 'Optional. Portrait shown to the right of the text on desktop.',
    }),
  ],
  preview: {
    select: { title: 'headline' },
    prepare: ({ title }) => ({ title: toPlainText(title) || 'Hero (About)', subtitle: 'Hero Section' }),
  },
})
