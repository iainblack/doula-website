import {
  PortableText as PortableTextReact,
  type PortableTextComponents,
  type PortableTextMarkComponent,
} from '@portabletext/react'
import { WORD_COLORS, toPlainText, type RichValue } from '@/lib/richText'

const em: PortableTextMarkComponent = ({ children }) => <em className="italic">{children}</em>

export const colorMarks: Record<string, PortableTextMarkComponent> = Object.fromEntries(
  WORD_COLORS.map(({ value, className }): [string, PortableTextMarkComponent] => [
    value,
    ({ children }) => <span className={className}>{children}</span>,
  ]),
)

const plainMarks: Record<string, PortableTextMarkComponent> = Object.fromEntries(
  WORD_COLORS.map(({ value }): [string, PortableTextMarkComponent] => [value, ({ children }) => <>{children}</>]),
)

// Blocks are separated by a blank line instead of wrapped in <p>, so this can sit
// inside any heading, quote or paragraph. Body text needs `whitespace-pre-line`.
const block: PortableTextComponents['block'] = ({ children, index }) => (
  <>
    {index > 0 && '\n\n'}
    {children}
  </>
)

const components: PortableTextComponents = { block, marks: { em, ...colorMarks } }
const componentsWithoutColor: PortableTextComponents = { block, marks: { em, ...plainMarks } }

interface RichTextProps {
  value: RichValue
  /** Phrase to italicise in headlines saved before they became rich text. */
  emphasis?: string | null
  emphasisClassName?: string
  /** Set to false on dark backgrounds, where the word colours are unreadable. */
  colors?: boolean
}

/** Drops blank lines at the start and end, which would show up as extra space. */
function trimBlankLines(value: RichValue): RichValue {
  if (!value) return value
  if (typeof value === 'string') return value.trim()
  const hasText = value.map((block) => toPlainText([block]).trim() !== '')
  return value.slice(Math.max(hasText.indexOf(true), 0), hasText.lastIndexOf(true) + 1)
}

export function RichText({ value: savedValue, emphasis, emphasisClassName = 'italic', colors = true }: RichTextProps) {
  const value = trimBlankLines(savedValue)
  if (!value?.length) return null

  if (typeof value === 'string') {
    const index = emphasis ? value.indexOf(emphasis) : -1
    if (!emphasis || index === -1) return <>{value}</>
    return (
      <>
        {value.slice(0, index)}
        <span className={emphasisClassName}>{emphasis}</span>
        {value.slice(index + emphasis.length)}
      </>
    )
  }

  return (
    <PortableTextReact
      value={value as React.ComponentProps<typeof PortableTextReact>['value']}
      components={colors ? components : componentsWithoutColor}
    />
  )
}
