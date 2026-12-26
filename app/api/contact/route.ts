import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export async function POST(req: NextRequest) {
  const resend = new Resend(process.env.RESEND_API_KEY)
  try {
    const body = await req.json()
    const rawName = String(body.name ?? '').trim()
    const rawCompany = String(body.company ?? '').trim()
    const rawContact = String(body.contact ?? body.email ?? '').trim()
    const rawMessage = String(body.message ?? body.friction ?? '').trim()

    if (!rawName || !rawContact) {
      return NextResponse.json(
        { error: 'Name and an email address or phone number are required.' },
        { status: 422 }
      )
    }

    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawContact)
    const safeName = escapeHtml(rawName)
    const safeCompany = escapeHtml(rawCompany || '—')
    const safeContact = escapeHtml(rawContact)
    const safeMessage = escapeHtml(rawMessage || '—').replace(/\n/g, '<br />')

    const adminNotificationHtml = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; background: #0B0A09; color: #F5F3ED; padding: 36px; border-radius: 8px; border: 1px solid #24221E;">
        <div style="border-left: 3px solid #C5A059; padding-left: 16px; margin-bottom: 28px;">
          <h1 style="font-size: 22px; margin: 0 0 6px; color: #C5A059;">New Website Inquiry</h1>
          <p style="margin: 0; color: #A8A397; font-size: 14px;">African Creators — africancreators.co.za</p>
        </div>

        <table style="width: 100%; border-collapse: collapse;">
          <tr style="border-bottom: 1px solid #24221E;">
            <td style="padding: 14px 0; color: #A8A397; font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; width: 36%;">Name</td>
            <td style="padding: 14px 0; font-size: 15px; font-weight: 600;">${safeName}</td>
          </tr>
          <tr style="border-bottom: 1px solid #24221E;">
            <td style="padding: 14px 0; color: #A8A397; font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em;">Organization</td>
            <td style="padding: 14px 0; font-size: 15px; font-weight: 600;">${safeCompany}</td>
          </tr>
          <tr style="border-bottom: 1px solid #24221E;">
            <td style="padding: 14px 0; color: #A8A397; font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em;">Email / Phone</td>
            <td style="padding: 14px 0; font-size: 15px; color: #C5A059;">${safeContact}</td>
          </tr>
          <tr>
            <td style="padding: 14px 0; color: #A8A397; font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; vertical-align: top;">Message</td>
            <td style="padding: 14px 0; font-size: 15px; line-height: 1.55;">${safeMessage}</td>
          </tr>
        </table>
      </div>
    `

    const subject = `New Inquiry — ${rawCompany || rawName}`

    try {
      await resend.emails.send({
        from: 'African Creators <tiisetso@africancreators.co.za>',
        to: ['mmabokotiisetso1@gmail.com'],
        subject,
        html: adminNotificationHtml,
        ...(isEmail ? { replyTo: rawContact } : {}),
      })
    } catch (adminErr) {
      console.error('Admin Gmail notification error:', adminErr)
    }

    try {
      await resend.emails.send({
        from: 'African Creators <tiisetso@africancreators.co.za>',
        to: ['tiisetso@africancreators.co.za'],
        subject,
        html: adminNotificationHtml,
        ...(isEmail ? { replyTo: rawContact } : {}),
      })
    } catch (businessErr) {
      console.error('Business email notification error:', businessErr)
    }

    if (isEmail) {
      try {
        await resend.emails.send({
          from: 'African Creators <tiisetso@africancreators.co.za>',
          to: [rawContact],
          subject: 'We received your message — African Creators',
          html: `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; background: #0B0A09; color: #F5F3ED; padding: 36px; border-radius: 8px; border: 1px solid #24221E;">
              <h1 style="font-size: 24px; margin: 0 0 8px; color: #C5A059;">Thank you for reaching out.</h1>
              <p style="color: #F5F3ED; line-height: 1.65;">Hi ${safeName},</p>
              <p style="color: #A8A397; line-height: 1.65;">
                We have received your message${rawCompany ? ` regarding <strong style="color: #F5F3ED;">${safeCompany}</strong>` : ''} and will get back to you within one business day.
              </p>
              <div style="margin-top: 32px; padding: 18px; background: #141311; border-radius: 6px; border-left: 3px solid #C5A059;">
                <p style="margin: 0 0 4px; font-size: 13px; color: #F5F3ED; font-weight: 600;">African Creators</p>
                <p style="margin: 0; font-size: 12px; color: #A8A397;">+27 76 354 0378 &bull; africancreators.co.za</p>
              </div>
            </div>
          `,
        })
      } catch (clientErr) {
        console.error('Client email confirmation error:', clientErr)
      }
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Contact form error:', err)
    return NextResponse.json(
      { error: 'Failed to submit form. Please try again.' },
      { status: 500 }
    )
  }
}
