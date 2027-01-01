/**
 * The Classes & Workshops page is hidden for now. Its content stays in Sanity.
 * To bring it back, set NEXT_PUBLIC_SHOW_CLASSES=true and redeploy.
 */
export const SHOW_CLASSES = process.env.NEXT_PUBLIC_SHOW_CLASSES === 'true'

/** Drops links to the classes page from CMS-managed menus while it is hidden. */
export function visibleLinks<T extends { url?: string | null }>(links?: T[] | null): T[] {
  return (links ?? []).filter((link) => SHOW_CLASSES || !isClassesUrl(link.url))
}

function isClassesUrl(url?: string | null): boolean {
  if (!url) return false
  const path = url.trim().replace(/^https?:\/\/[^/]+/i, '').split(/[?#]/)[0].replace(/\/+$/, '')
  return path === '/classes'
}
