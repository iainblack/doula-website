import { defineType, defineField } from 'sanity'
import { textLength } from '../../../lib/sanity/schemas/objects/richText'
import { toPlainText } from '../../../lib/richText'

export const newsletterSignup = defineType({
  name: 'newsletterSignup',
  title: 'Newsletter Signup',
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
      description: 'Optional. A short line of supporting text beneath the heading.',
    }),
    defineField({
      name: 'buttonLabel',
      title: 'Button Label',
      type: 'string',
      description: 'Optional. Defaults to "Subscribe" if left blank.',
    }),
  ],
  preview: {
    select: { title: 'heading' },
    prepare: ({ title }) => ({ title: toPlainText(title) || 'Newsletter Signup', subtitle: 'Newsletter Signup Section' }),
  },
})
