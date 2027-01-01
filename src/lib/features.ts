/**
 * The Classes & Workshops page is shown only when "Show Classes & Workshops"
 * is switched on in Studio → Settings. Its content is kept either way.
 */

/** Drops links to the classes page from CMS-managed menus while it is hidden. */
export function visibleLinks<T extends { url?: string | null }>(
  links: T[] | null | undefined,
  showClasses: boolean | null | undefined,
): T[] {
  return (links ?? []).filter((link) => showClasses || !isClassesUrl(link.url))
}

function isClassesUrl(url?: string | null): boolean {
  if (!url) return false
  const path = url.trim().replace(/^https?:\/\/[^/]+/i, '').split(/[?#]/)[0].replace(/\/+$/, '')
  return path === '/classes'
}
