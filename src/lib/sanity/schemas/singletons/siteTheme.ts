import { defineType, defineField } from 'sanity'
import { PalettePicker } from '../../../../sanity/components/PalettePicker'
import { PALETTES } from '../../../theme/palettes'

export const siteTheme = defineType({
  name: 'siteTheme',
  title: 'Site Theme',
  type: 'document',
  description: 'Pick the colours used across the whole site.',
  fields: [
    defineField({
      name: 'palette',
      title: 'Colour Theme',
      type: 'string',
      description: 'Choose one. If none is chosen, the site keeps its current colours.',
      options: { list: PALETTES.map(({ title, value }) => ({ title, value })) },
      components: { input: PalettePicker },
    }),
    // Individual colours from before the palettes. Hidden, and used only when no palette is chosen.
    defineField({
      name: 'colorPrimary',
      title: 'Primary Colour',
      type: 'color',
      hidden: true,
      description: 'Main brand colour — buttons, links, and key accents.',
    }),
    defineField({
      name: 'colorPrimaryHover',
      title: 'Primary Colour — Hover State',
      type: 'color',
      hidden: true,
      description: 'Darker shade used when hovering over primary buttons.',
    }),
    defineField({
      name: 'colorPrimaryForeground',
      title: 'Primary Colour — Text on Primary',
      type: 'color',
      hidden: true,
      description: 'Text/icon colour drawn on top of primary-coloured backgrounds.',
    }),
    defineField({
      name: 'colorBackground',
      title: 'Page Background',
      type: 'color',
      hidden: true,
      description: 'Main page background colour.',
    }),
    defineField({
      name: 'colorSurface',
      title: 'Surface / Card Background',
      type: 'color',
      hidden: true,
      description: 'Background colour for cards and elevated surfaces.',
    }),
    defineField({
      name: 'colorForeground',
      title: 'Primary Text Colour',
      type: 'color',
      hidden: true,
      description: 'Main body text colour.',
    }),
    defineField({
      name: 'colorMuted',
      title: 'Secondary / Muted Text Colour',
      type: 'color',
      hidden: true,
      description: 'Used for captions, overlines, and less-prominent text.',
    }),
    defineField({
      name: 'colorBorder',
      title: 'Border / Divider Colour',
      type: 'color',
      hidden: true,
      description: 'Colour for borders and subtle dividers.',
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Site Theme' }),
  },
})
