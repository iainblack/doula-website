/**
 * Ready-made site palettes, shared by the Studio picker and the root layout.
 * Keys are the names (without `--color-`) of the CSS variables in globals.css.
 * Anything a palette leaves out keeps its globals.css default.
 */
export interface Palette {
  value: string
  title: string
  description: string
  /** Preview colours shown in the Studio picker */
  swatches: string[]
  colors: Record<string, string>
}

const FOREST_GREEN = '#2f5d3a'
const WARM_BROWN = '#6b4a32'
const ORANGE_ACCENT = '#b4511a'
const BROWN_TEXT = '#5c4433'

export const PALETTES: Palette[] = [
  {
    value: 'forest',
    title: 'Forest green',
    description: 'Green buttons and headings, brown text, orange accents.',
    swatches: [FOREST_GREEN, BROWN_TEXT, ORANGE_ACCENT],
    colors: {
      primary: FOREST_GREEN,
      'primary-hover': '#234a2d',
      'primary-foreground': '#ffffff',
      'primary-container': '#b5cbb3',
      'on-primary-container': '#234a2d',
      accent: ORANGE_ACCENT,
      muted: BROWN_TEXT,
    },
  },
  {
    value: 'brown',
    title: 'Brown',
    description: 'Brown buttons and headings, touches of green, orange accents.',
    swatches: [WARM_BROWN, FOREST_GREEN, ORANGE_ACCENT],
    colors: {
      primary: WARM_BROWN,
      'primary-hover': '#523724',
      'primary-foreground': '#ffffff',
      'primary-container': '#b5cbb3',
      'on-primary-container': FOREST_GREEN,
      accent: ORANGE_ACCENT,
      muted: BROWN_TEXT,
    },
  },
]

export function getPalette(value?: string | null): Palette | undefined {
  return PALETTES.find((p) => p.value === value)
}
