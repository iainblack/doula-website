import { sanityFetch } from '@/lib/sanity/fetch'
import { showClassesQuery } from '@/lib/sanity/queries'

/** Server-side read of the Studio switch. Hidden if unset or Sanity can't be reached. */
export async function getShowClasses(): Promise<boolean> {
  // Lets the Playwright suite test the page without changing live settings
  if (process.env.FORCE_SHOW_CLASSES === 'true') return true
  return (await sanityFetch<boolean | null>(showClassesQuery).catch(() => null)) === true
}
