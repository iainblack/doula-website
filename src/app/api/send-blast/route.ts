import { NextRequest, NextResponse } from 'next/server'
import { writeClient } from '@/lib/sanity/client'
import { buildBlastEmail } from '@/lib/email/template'

export async function POST(request: NextRequest) {
  const { id } = await request.json().catch(() => ({}))

  if (!id || typeof id !== 'string') {
    return NextResponse.json({ error: 'Missing blast document ID' }, { status: 400 })
  }

  const audienceId = process.env.RESEND_AUDIENCE_ID
  const apiKey = process.env.RESEND_API_KEY
  const fromEmail = process.env.RESEND_FROM_EMAIL
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://yourdomain.com'

  if (!audienceId || !apiKey || !fromEmail) {
    return NextResponse.json({ error: 'Missing Resend environment variables' }, { status: 500 })
  }

  if (fromEmail === 'onboarding@resend.dev') {
    return NextResponse.json(
      {
        error:
          'A verified sending domain is required to send broadcasts. Update RESEND_FROM_EMAIL in your environment variables and verify the domain at resend.com/domains.',
      },
      { status: 400 }
    )
  }

  // Fetch the blast document from Sanity
  const blast = await writeClient.fetch<{
    _id: string
    subject: string
    previewText?: string
    body: string
    status: string
    _rev: string
    sendRequestedAt?: string
    siteName?: string
  } | null>(
    `*[_type == "emailBlast" && _id == $id][0]{ _id, _rev, subject, previewText, body, status, sendRequestedAt, "siteName": *[_id == "siteSettings"][0].siteName }`,
    { id }
  )

  if (!blast) {
    return NextResponse.json({ error: 'Blast not found' }, { status: 404 })
  }

  if (!blast.subject || !blast.body) {
    return NextResponse.json({ error: 'Add a subject and body before sending' }, { status: 400 })
  }

  if (!blast.siteName) {
    return NextResponse.json({ error: 'Add a Site Name in Settings before sending' }, { status: 400 })
  }

  if (blast.status === 'sent') {
    return NextResponse.json({ error: 'This blast has already been sent' }, { status: 409 })
  }

  // Only an editor signed in to Studio can write sendRequestedAt, so a fresh value means
  // this send was requested from Studio and not by someone who just learned the document ID.
  const requestedAt = blast.sendRequestedAt ? Date.parse(blast.sendRequestedAt) : NaN
  const age = Date.now() - requestedAt
  if (Number.isNaN(requestedAt) || age < -30_000 || age > 2 * 60_000) {
    return NextResponse.json(
      { error: 'Send requests must come from Studio. Use the Send Blast button.' },
      { status: 403 }
    )
  }

  // Use the request up: a replay or a double click fails here instead of sending twice
  try {
    await writeClient.patch(id).ifRevisionId(blast._rev).unset(['sendRequestedAt']).commit()
  } catch {
    return NextResponse.json({ error: 'This blast is already being sent' }, { status: 409 })
  }

  // Build HTML — paragraphs separated by blank lines, {{email}} replaced by Resend at send time
  const html = buildBlastEmail({ body: blast.body, previewText: blast.previewText, siteUrl, siteName: blast.siteName })

  // Create Resend broadcast
  const createRes = await fetch('https://api.resend.com/broadcasts', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      audience_id: audienceId,
      from: fromEmail,
      name: blast.subject,
      subject: blast.subject,
      html,
      text: blast.body,
    }),
  })

  const createData = await createRes.json()
  if (!createRes.ok) {
    console.error('Resend broadcast create error:', createData)
    return NextResponse.json(
      { error: createData.message || 'Failed to create broadcast' },
      { status: 500 }
    )
  }

  // Send the broadcast
  const sendRes = await fetch(`https://api.resend.com/broadcasts/${createData.id}/send`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}` },
  })

  if (!sendRes.ok) {
    const sendData = await sendRes.json()
    console.error('Resend broadcast send error:', sendData)
    return NextResponse.json(
      { error: sendData.message || 'Failed to send broadcast' },
      { status: 500 }
    )
  }

  // Mark the Sanity document as sent
  await writeClient
    .patch(id)
    .set({ status: 'sent', sentAt: new Date().toISOString() })
    .commit()

  return NextResponse.json({ success: true })
}
