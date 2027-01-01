import { toPlainText as blocksToPlainText } from '@portabletext/react'

/**
 * Formatted text from the Studio. Content saved before the switch to rich text
 * is still a plain string, so everything that reads these fields accepts both.
 */
export type RichValue = string | readonly unknown[] | null | undefined

type Blocks = Parameters<typeof blocksToPlainText>[0]

/** Word colours editors can pick. Values live in globals.css. */
export const WORD_COLORS = [
  { title: 'Green', value: 'color-green', className: 'text-word-green', cssVar: 'var(--color-word-green)' },
  { title: 'Brown', value: 'color-brown', className: 'text-word-brown', cssVar: 'var(--color-word-brown)' },
  { title: 'Orange', value: 'color-orange', className: 'text-word-orange', cssVar: 'var(--color-word-orange)' },
] as const

export function toPlainText(value: RichValue): string {
  if (!value) return ''
  return typeof value === 'string' ? value : blocksToPlainText(value as Blocks)
}

/** Splits text into paragraphs, for layouts that space each one out. */
export function toParagraphs(value: RichValue): RichValue[] {
  if (!value) return []
  if (typeof value === 'string') return value.split(/\n\n+/).filter(Boolean)
  return value.map((block) => [block]).filter((p) => toPlainText(p).trim())
}
