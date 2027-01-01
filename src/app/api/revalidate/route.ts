import { revalidatePath } from 'next/cache'
import { NextRequest, NextResponse } from 'next/server'
import { parseBody } from 'next-sanity/webhook'

// Documents that feed the pages, layout or theme. Editing any of them must refresh the site.
const SITE_WIDE_TYPES = [
  'navbar',
  'footer',
  'siteSettings',
  'siteTheme',
  'homePage',
  'aboutPage',
  'servicesPage',
  'classesPage',
  'testimonialsPage',
  'contactPage',
  'servicePackage',
  'class',
]

export async function POST(req: NextRequest) {
  try {
    const { body, isValidSignature } = await parseBody<{
      _type: string
      slug?: { current: string }
    }>(req, process.env.SANITY_WEBHOOK_SECRET)

    if (!isValidSignature) {
      return new NextResponse('Invalid signature', { status: 401 })
    }

    if (!body?._type) {
      return new NextResponse('Bad request', { status: 400 })
    }

    if (body._type === 'page') {
      const slug = body.slug?.current
      if (slug === 'home') {
        revalidatePath('/')
      } else if (slug) {
        revalidatePath(`/${slug}`)
      }
    } else if (body._type === 'post') {
      revalidatePath(`/blog/${body.slug?.current}`)
      revalidatePath('/blog')
    } else if (SITE_WIDE_TYPES.includes(body._type)) {
      // Small site: refresh every page rather than map each document to a path
      revalidatePath('/', 'layout')
    }

    return NextResponse.json({ revalidated: true, type: body._type })
  } catch (err) {
    console.error('Revalidation error:', err)
    return new NextResponse('Revalidation error', { status: 500 })
  }
}
