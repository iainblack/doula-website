import { defineType, defineField } from 'sanity'
import { MaterialIconPicker } from '../../../sanity/components/MaterialIconPicker'
import { textLength } from '../../../lib/sanity/schemas/objects/richText'
import { toPlainText } from '../../../lib/richText'

export const certifications = defineType({
  name: 'certifications',
  title: 'Certifications',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'richHeading',
      validation: r => r.required().custom(textLength(80)),
    }),
    defineField({
      name: 'subheading',
      title: 'Subheading',
      type: 'richHeading',
      description: 'Optional. A short line shown beneath the heading.',
    }),
    defineField({
      name: 'items',
      title: 'Certifications',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'certificationItem',
          fields: [
            defineField({
              name: 'icon',
              title: 'Icon',
              type: 'string',
              components: { input: MaterialIconPicker },
            }),
            defineField({ name: 'title', title: 'Title', type: 'richHeading', validation: r => r.required().custom(textLength()) }),
            defineField({
              name: 'description',
              title: 'Description',
              type: 'richText',
              description: 'Optional. A short sentence about this certification.',
            }),
            defineField({
              name: 'certFile',
              title: 'Certificate PDF',
              type: 'file',
              options: { accept: '.pdf' },
              description: 'Optional. Upload a PDF certificate directly.',
            }),
            defineField({
              name: 'certUrl',
              title: 'Certificate URL',
              type: 'url',
              description: 'Optional. Link to an external certificate page (used if no PDF is uploaded above).',
            }),
          ],
          preview: {
            select: { title: 'title', subtitle: 'description' },
            prepare: ({ title, subtitle }) => ({ title: toPlainText(title) || 'Certification', subtitle: toPlainText(subtitle) }),
          },
        },
      ],
    }),
  ],
  preview: {
    select: { title: 'heading' },
    prepare: ({ title }) => ({ title: toPlainText(title) || 'Certifications', subtitle: 'Certifications Section' }),
  },
})
