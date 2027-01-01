'use client'

import { set, unset } from 'sanity'
import type { StringInputProps } from 'sanity'
import { PALETTES } from '../../lib/theme/palettes'

export function PalettePicker({ value, onChange, readOnly }: StringInputProps) {
  return (
    <div role="radiogroup" aria-label="Colour theme" style={{ display: 'grid', gap: '12px' }}>
      {PALETTES.map((palette) => {
        const selected = value === palette.value
        return (
          <button
            key={palette.value}
            type="button"
            role="radio"
            aria-checked={selected}
            disabled={readOnly}
            onClick={() => onChange(selected ? unset() : set(palette.value))}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              padding: '16px',
              textAlign: 'left',
              font: 'inherit',
              color: 'var(--card-fg-color, #333)',
              background: 'var(--card-bg-color, #fff)',
              border: selected
                ? '2px solid var(--card-focus-ring-color, #0070f3)'
                : '2px solid var(--card-border-color, #ddd)',
              borderRadius: '6px',
              cursor: readOnly ? 'default' : 'pointer',
            }}
          >
            <span aria-hidden="true" style={{ display: 'flex', flexShrink: 0 }}>
              {palette.swatches.map((color) => (
                <span key={color} style={{ width: 36, height: 36, background: color }} />
              ))}
            </span>
            <span>
              <strong style={{ display: 'block', marginBottom: 4 }}>{palette.title}</strong>
              <span style={{ fontSize: 13 }}>{palette.description}</span>
            </span>
          </button>
        )
      })}
    </div>
  )
}
