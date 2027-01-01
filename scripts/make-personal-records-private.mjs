/**
 * Moves existing class registrations and subscribers to private document IDs.
 *
 * Sanity IDs can't be changed, so each record is copied to an ID containing a
 * dot (readable only with a login or token) and the public original is deleted
 * in the same transaction. Records that are already private are skipped.
 *
 * Preview (changes nothing): node scripts/make-personal-records-private.mjs
 * Apply:                     node scripts/make-personal-records-private.mjs --apply
 *
 * Take a backup first, outside the repo because it holds personal details:
 *   npx sanity dataset export production ~/doula-backup.tar.gz
 */

import { createClient } from '@sanity/client'

process.loadEnvFile('.env.local')

const apply = process.argv.includes('--apply')
const KINDS = { classRegistration: 'registration', subscriber: 'subscriber' }

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production',
  token: process.env.SANITY_SEED_TOKEN,
  apiVersion: '2025-01-01',
  perspective: 'raw',
  useCdn: false,
})

for (const [type, kind] of Object.entries(KINDS)) {
  const docs = await client.fetch(`*[_type == $type]`, { type })
  const publicDocs = docs.filter((doc) => !doc._id.includes('.'))
  const draftOf = new Set(docs.filter((d) => d._id.startsWith('drafts.')).map((d) => d._id.slice(7)))

  console.log(`${type}: ${publicDocs.length} public, ${docs.length - publicDocs.length} already private or draft`)

  for (const doc of publicDocs) {
    if (draftOf.has(doc._id)) {
      console.warn(`  Skipped ${doc._id}: it has unpublished edits. Publish or discard them, then run again.`)
      continue
    }
    if (!apply) continue

    const { _id, _rev, _updatedAt, ...fields } = doc
    await client
      .transaction()
      // Fails the whole transaction if the record changed since it was read
      .patch(_id, (p) => p.ifRevisionId(_rev).setIfMissing({ status: 'active' }))
      .create({ ...fields, _id: `private.${kind}.${_id}` })
      .delete(_id)
      .commit()
    console.log(`  Moved ${_id}`)
  }
}

if (!apply) console.log('\nPreview only. Nothing was changed. Add --apply to move the public records.')
