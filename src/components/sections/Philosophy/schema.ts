import { defineType, defineField } from 'sanity'
import { textLength } from '../../../lib/sanity/schemas/objects/richText'
import { toPlainText } from '../../../lib/richText'

export const philosophy = defineType({
  name: 'philosophy',
  title: 'Philosophy & Experience',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'richHeading',
      validation: r => r.required().custom(textLength(80)),
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'richText',
      validation: r => r.required().custom(textLength()),
    }),
    defineField({
      name: 'pullQuote',
      title: 'Pull Quote',
      type: 'richText',
      description: 'Optional. A highlighted quote shown with a left border accent below the body text.',
    }),
  ],
  preview: {
    select: { title: 'heading' },
    prepare: ({ title }) => ({ title: toPlainText(title) || 'Philosophy', subtitle: 'Philosophy & Experience Section' }),
  },
})
