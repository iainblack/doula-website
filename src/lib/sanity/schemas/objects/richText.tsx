import { defineType, defineArrayMember } from 'sanity'
import { WORD_COLORS, toPlainText, type RichValue } from '../../../richText'

export const wordColorDecorators = WORD_COLORS.map(({ title, value, cssVar }) => ({
  title,
  value,
  icon: () => <span style={{ color: cssVar, fontWeight: 700 }}>A</span>,
  component: ({ children }: { children?: React.ReactNode }) => (
    <span style={{ color: cssVar }}>{children}</span>
  ),
}))

const formatting = {
  styles: [{ title: 'Normal', value: 'normal' }],
  lists: [],
  marks: {
    decorators: [{ title: 'Italic', value: 'em' }, ...wordColorDecorators],
    annotations: [],
  },
}

/** Paragraph text: line breaks, italics and word colours. */
export const richText = defineType({
  name: 'richText',
  title: 'Text',
  type: 'array',
  description: 'Press Enter for a new paragraph, or Shift + Enter for a new line.',
  of: [defineArrayMember({ type: 'block', ...formatting })],
})

/** Single-line text such as headings: italics and word colours. */
export const richHeading = defineType({
  name: 'richHeading',
  title: 'Heading',
  type: 'array',
  of: [defineArrayMember({ type: 'block', options: { oneLine: true }, ...formatting })],
})

/** Validation for required rich text: not blank, and optionally no longer than `max`. */
export function textLength(max?: number) {
  return (value: unknown) => {
    const text = toPlainText(value as RichValue).trim()
    if (!text) return 'Required'
    if (max && text.length > max) return `Must be at most ${max} characters long`
    return true
  }
}
