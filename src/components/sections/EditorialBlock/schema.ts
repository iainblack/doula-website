import { defineType, defineField } from 'sanity'
import { textLength } from '../../../lib/sanity/schemas/objects/richText'
import { toPlainText } from '../../../lib/richText'

export const editorialBlock = defineType({
  name: 'editorialBlock',
  title: 'Editorial Block',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'richHeading',
      validation: r => r.required().custom(textLength(120)),
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'richText',
      validation: r => r.required().custom(textLength()),
    }),
    defineField({
      name: 'highlightText',
      title: 'Highlight Text',
      type: 'string',
      description: 'Optional. A short phrase displayed in small caps above the heading.',
    }),
    defineField({
      name: 'pullQuote',
      title: 'Pull Quote',
      type: 'richText',
      description: 'Optional. A highlighted quote displayed prominently alongside the body text.',
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'imageWithAlt',
      description: 'Optional. When present, the layout shifts to two-thirds text and one-third image.',
    }),
  ],
  preview: {
    select: { title: 'heading' },
    prepare: ({ title }) => ({ title: toPlainText(title) || 'Editorial Block', subtitle: 'Editorial Block Section' }),
  },
})
