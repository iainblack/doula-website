/**
 * Converts text saved as plain strings into the rich text format, so the italic
 * and word colour buttons work on it in the Studio. The wording is unchanged.
 *
 *   npm run convert:rich-text               shows what would change, writes nothing
 *   npm run convert:rich-text -- --apply    saves a backup file, then converts
 *   npm run convert:rich-text -- --restore <backup file>
 *
 * Run --apply only AFTER the version of the site that supports rich text is live.
 * Older versions crash on converted content. Safe to run more than once.
 */
import { randomBytes } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

const H = 'heading'
const T = 'text'

const hero = { headline: H, body: T }
const testimonialQuote = { quote: T }
const banner = { heading: H, body: T }

// Document type → fields to convert. `[]` means every item in the list.
const FIELDS = {
  homePage: {
    hero,
    editorialBlock: { heading: H, body: T, pullQuote: T },
    featureGrid: { heading: H, 'features[]': { title: H, description: T } },
    testimonialQuote,
  },
  aboutPage: {
    hero,
    philosophy: { heading: H, body: T, pullQuote: T },
    certifications: { heading: H, subheading: H, 'items[]': { title: H, description: T } },
    testimonialQuote,
    ctaBanner: banner,
  },
  servicesPage: { hero, faq: { heading: H, 'faqs[]': { question: H, answer: T } } },
  classesPage: { hero, newsletterSignup: banner },
  testimonialsPage: {
    hero,
    testimonialGrid: { 'testimonials[]': { quote: T, body: T } },
    ctaBanner: banner,
  },
  contactPage: { contactDetail: { headline: H, body: T, pullQuote: T }, contactForm: { heading: H } },
  servicePackage: { tagline: H, summary: T, pullQuote: T },
  class: { description: T },
}

const key = () => randomBytes(6).toString('hex')
const span = (text, marks = []) => ({ _type: 'span', _key: key(), text, marks })
const block = (children) => ({ _type: 'block', _key: key(), style: 'normal', markDefs: [], children })

export function toBlocks(text, kind, emphasis, emphasisMarks = ['em']) {
  if (kind === T) {
    return text.replace(/\r\n/g, '\n').trim().split(/\n\n+/).filter((p) => p.trim()).map((p) => block([span(p)]))
  }
  const line = text.replace(/\s*\n\s*/g, ' ').trim()
  if (!line) return []
  const at = emphasis ? line.indexOf(emphasis) : -1
  if (at === -1) return [block([span(line)])]
  return [
    block(
      [
        span(line.slice(0, at)),
        span(emphasis, emphasisMarks),
        span(line.slice(at + emphasis.length)),
      ].filter((s) => s.text),
    ),
  ]
}

/** Returns the Sanity patch for one document: { set, unset }. */
export function convertDocument(doc) {
  const set = {}
  const unset = []

  function walk(value, fields, path) {
    if (!value) return
    for (const [name, kind] of Object.entries(fields)) {
      if (name.endsWith('[]')) {
        const list = name.slice(0, -2)
        value[list]?.forEach?.((item, i) =>
          walk(item, kind, `${path}${list}[${item?._key ? `_key=="${item._key}"` : i}].`),
        )
      } else if (typeof kind === 'object') {
        walk(value[name], kind, `${path}${name}.`)
      } else if (typeof value[name] === 'string') {
        const isTitle = name === 'headline' || (name === 'heading' && value.headlineEmphasis)
        // The About page banner showed its italic phrase in the main brand colour too
        const marks = name === 'heading' ? ['em', 'color-green'] : ['em']
        const blocks = toBlocks(value[name], kind, isTitle ? value.headlineEmphasis : null, marks)
        if (blocks.length) set[path + name] = blocks
        else unset.push(path + name)
        if (isTitle && value.headlineEmphasis !== undefined) unset.push(`${path}headlineEmphasis`)
      }
    }
  }

  walk(doc, FIELDS[doc._type] ?? {}, '')
  return { set, unset }
}

async function main() {
  const { createClient } = await import('@sanity/client')
  process.loadEnvFile('.env.local')
  const client = createClient({
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production',
    token: process.env.SANITY_SEED_TOKEN,
    apiVersion: '2025-02-19',
    perspective: 'raw', // include unpublished drafts
    useCdn: false,
  })

  const [mode, file] = process.argv.slice(2)

  if (mode === '--restore') {
    const docs = JSON.parse(readFileSync(file, 'utf8'))
    const tx = client.transaction()
    docs.forEach((doc) => tx.createOrReplace(doc))
    await tx.commit()
    console.log(`Restored ${docs.length} documents from ${file}.`)
    return
  }

  const docs = await client.fetch('*[_type in $types]', { types: Object.keys(FIELDS) })
  const changes = docs
    .map((doc) => ({ doc, patch: convertDocument(doc) }))
    .filter(({ patch }) => Object.keys(patch.set).length || patch.unset.length)

  for (const { doc, patch } of changes) {
    console.log(`\n${doc._id} (${doc._type})`)
    for (const [path, blocks] of Object.entries(patch.set)) {
      console.log(`  ${path}: ${blocks.length} paragraph(s), "${blocks[0].children.map((c) => c.text).join('').slice(0, 50)}"`)
    }
  }
  console.log(`\n${changes.length} of ${docs.length} documents need converting.`)
  if (!changes.length) return
  if (mode !== '--apply') {
    console.log('Nothing was changed. Run again with --apply once the new version of the site is live.')
    return
  }

  const backup = `sanity-backup-${new Date().toISOString().replace(/[:.]/g, '-')}.json`
  writeFileSync(backup, JSON.stringify(changes.map(({ doc }) => doc), null, 2))
  console.log(`Backup saved to ${backup}`)

  // One transaction: either every document converts or none do
  const tx = client.transaction()
  for (const { doc, patch } of changes) {
    tx.patch(doc._id, { ...patch, ifRevisionID: doc._rev })
  }
  await tx.commit()
  console.log(`Converted ${changes.length} documents.`)
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) await main()
