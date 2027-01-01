/**
 * Builds a document ID for records that hold personal details.
 *
 * The dataset is public, so anyone can read documents at the root path. Sanity
 * only serves IDs containing a dot to authenticated requests, which keeps these
 * records visible in Studio and to writeClient but not to the public.
 */
export function privateId(kind: 'registration' | 'subscriber'): string {
  return `private.${kind}.${crypto.randomUUID()}`
}
