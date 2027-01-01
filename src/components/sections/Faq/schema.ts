import { defineType, defineField } from 'sanity'
import { textLength } from '../../../lib/sanity/schemas/objects/richText'
import { toPlainText } from '../../../lib/richText'

export const faq = defineType({
  name: 'faq',
  title: 'FAQ',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'richHeading',
      description: 'Optional. Section heading shown above the questions.',
    }),
    defineField({
      name: 'faqs',
      title: 'Questions',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'question', title: 'Question', type: 'richHeading', validation: r => r.required().custom(textLength()) }),
            defineField({ name: 'answer', title: 'Answer', type: 'richText', validation: r => r.required().custom(textLength()) }),
          ],
          preview: {
            select: { title: 'question' },
            prepare: ({ title }) => ({ title: toPlainText(title) || 'Question', subtitle: 'FAQ Item' }),
          },
        },
      ],
    }),
  ],
  preview: {
    select: { title: 'heading' },
    prepare: ({ title }) => ({ title: toPlainText(title) || 'FAQ', subtitle: 'FAQ Section' }),
  },
})
