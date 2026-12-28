import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { RESUME } from '../../../lib/resume-data'

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function buildAdminEmailHtml(params: {
  name: string
  email: string
  subject: string
  message: string
  sentAt: string
}) {
  const safeName = escapeHtml(params.name)
  const safeEmail = escapeHtml(params.email)
  const safeSubject = escapeHtml(params.subject)
  const safeMessage = escapeHtml(params.message).replace(/\n/g, '<br />')
  const mailtoReply = `mailto:${encodeURIComponent(params.email)}?subject=${encodeURIComponent(`Re: ${params.subject}`)}`

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Inquiry from ${safeName}</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#09090b;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f4f4f5;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px;background-color:#ffffff;border:1px solid #e4e4e7;border-radius:16px;overflow:hidden;">
          <!-- Header -->
          <tr>
            <td style="background-color:#09090b;padding:28px 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <span style="display:inline-block;background-color:#ffffff;color:#09090b;font-weight:700;font-size:12px;letter-spacing:0.04em;padding:6px 10px;border-radius:6px;">SP</span>
                  </td>
                  <td align="right" style="font-size:11px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:#a1a1aa;letter-spacing:0.06em;text-transform:uppercase;">
                    Portfolio Inquiry
                  </td>
                </tr>
              </table>
              <h1 style="margin:18px 0 4px;font-size:22px;font-weight:700;color:#ffffff;letter-spacing:-0.02em;">
                New message from ${safeName}
              </h1>
              <p style="margin:0;font-size:14px;color:#a1a1aa;">${safeSubject}</p>
            </td>
          </tr>

          <!-- Sender Details -->
          <tr>
            <td style="padding:28px 32px 0;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#fafafa;border:1px solid #e4e4e7;border-radius:12px;">
                <tr>
                  <td style="padding:16px 20px;border-bottom:1px solid #e4e4e7;font-size:13px;">
                    <span style="display:inline-block;width:72px;color:#71717a;font-weight:500;">From</span>
                    <span style="color:#09090b;font-weight:600;">${safeName}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:16px 20px;border-bottom:1px solid #e4e4e7;font-size:13px;">
                    <span style="display:inline-block;width:72px;color:#71717a;font-weight:500;">Email</span>
                    <a href="mailto:${safeEmail}" style="color:#09090b;font-weight:600;text-decoration:underline;">${safeEmail}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:16px 20px;font-size:13px;">
                    <span style="display:inline-block;width:72px;color:#71717a;font-weight:500;">Received</span>
                    <span style="color:#27272a;">${escapeHtml(params.sentAt)} IST</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Message Body -->
          <tr>
            <td style="padding:24px 32px;">
              <p style="margin:0 0 10px;font-size:11px;font-weight:600;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:#71717a;letter-spacing:0.08em;text-transform:uppercase;">
                Message
              </p>
              <div style="border-left:3px solid #09090b;padding:4px 0 4px 18px;font-size:15px;line-height:1.65;color:#18181b;">
                ${safeMessage}
              </div>

              <div style="margin-top:28px;">
                <a href="${mailtoReply}" style="display:inline-block;background-color:#09090b;color:#ffffff;font-size:14px;font-weight:600;text-decoration:none;padding:12px 24px;border-radius:8px;">
                  Reply to ${safeName} &rarr;
                </a>
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:18px 32px;background-color:#fafafa;border-top:1px solid #e4e4e7;font-size:12px;color:#71717a;">
              Sent via <a href="${RESUME.portfolioUrl}" style="color:#09090b;text-decoration:none;font-weight:500;">sundrampandey.vercel.app</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

function buildConfirmationEmailHtml(params: {
  name: string
  subject: string
  message: string
}) {
  const safeName = escapeHtml(params.name)
  const safeSubject = escapeHtml(params.subject)
  const safeMessage = escapeHtml(params.message).replace(/\n/g, '<br />')

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Thanks for reaching out</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#09090b;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f4f4f5;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px;background-color:#ffffff;border:1px solid #e4e4e7;border-radius:16px;overflow:hidden;">
          <!-- Header -->
          <tr>
            <td style="background-color:#09090b;padding:28px 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <span style="display:inline-block;background-color:#ffffff;color:#09090b;font-weight:700;font-size:12px;letter-spacing:0.04em;padding:6px 10px;border-radius:6px;">SP</span>
                  </td>
                  <td align="right" style="font-size:11px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:#a1a1aa;letter-spacing:0.06em;text-transform:uppercase;">
                    Confirmation
                  </td>
                </tr>
              </table>
              <h1 style="margin:18px 0 6px;font-size:22px;font-weight:700;color:#ffffff;letter-spacing:-0.02em;">
                Thanks for reaching out, ${safeName}.
              </h1>
              <p style="margin:0;font-size:14px;color:#a1a1aa;line-height:1.5;">
                I&apos;ve received your message and will get back to you within 24 hours.
              </p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:28px 32px;">
              <p style="margin:0 0 18px;font-size:14px;line-height:1.65;color:#27272a;">
                Hi ${safeName},<br /><br />
                Thank you for contacting me through my portfolio. Here is a copy of your message for your records:
              </p>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#fafafa;border:1px solid #e4e4e7;border-radius:12px;">
                <tr>
                  <td style="padding:16px 20px;border-bottom:1px solid #e4e4e7;">
                    <p style="margin:0 0 4px;font-size:11px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:#71717a;text-transform:uppercase;letter-spacing:0.06em;">Subject</p>
                    <p style="margin:0;font-size:14px;font-weight:600;color:#09090b;">${safeSubject}</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:16px 20px;">
                    <p style="margin:0 0 6px;font-size:11px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:#71717a;text-transform:uppercase;letter-spacing:0.06em;">Message</p>
                    <p style="margin:0;font-size:14px;line-height:1.6;color:#27272a;">${safeMessage}</p>
                  </td>
                </tr>
              </table>

              <p style="margin:24px 0 14px;font-size:14px;line-height:1.6;color:#27272a;">
                If your inquiry is urgent, feel free to reply directly to this email or reach me at <a href="tel:${RESUME.phone.replace(/\s+/g, '')}" style="color:#09090b;font-weight:600;text-decoration:none;">${RESUME.phone}</a>.
              </p>

              <div style="margin-top:20px;padding-top:20px;border-top:1px solid #e4e4e7;">
                <p style="margin:0;font-size:14px;font-weight:700;color:#09090b;">${RESUME.name}</p>
                <p style="margin:2px 0 0;font-size:13px;color:#52525b;">${RESUME.title} &middot; Founder &amp; CEO, ${RESUME.companyName}</p>
                <p style="margin:10px 0 0;font-size:12px;color:#71717a;">
                  <a href="${RESUME.portfolioUrl}" style="color:#09090b;text-decoration:underline;margin-right:12px;">Portfolio</a>
                  <a href="${RESUME.companyUrl}" style="color:#09090b;text-decoration:underline;margin-right:12px;">Sundram Tech</a>
                  <a href="${RESUME.linkedin}" style="color:#09090b;text-decoration:underline;margin-right:12px;">LinkedIn</a>
                  <a href="${RESUME.github}" style="color:#09090b;text-decoration:underline;">GitHub</a>
                </p>
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:16px 32px;background-color:#fafafa;border-top:1px solid #e4e4e7;font-size:11px;color:#71717a;">
              This is an automated confirmation email from ${RESUME.portfolioUrl.replace(/^https?:\/\//, '')}.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string
      email?: string
      subject?: string
      message?: string
    }

    const name = body.name?.trim() || ''
    const email = body.email?.trim() || ''
    const subject = body.subject?.trim() || 'Portfolio Inquiry'
    const message = body.message?.trim() || ''

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: 'Name, email, and message are required.' },
        { status: 400 }
      )
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Please provide a valid email address.' },
        { status: 400 }
      )
    }

    const emailUser = process.env.EMAIL_USER?.trim()
    const emailPass = process.env.EMAIL_PASS?.replace(/\s+/g, '')

    if (!emailUser || !emailPass) {
      return NextResponse.json(
        { success: false, error: 'Email service is not configured.' },
        { status: 500 }
      )
    }

    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    })

    const sentAt = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'short',
    })

    // 1. Primary notification email to Sundram
    await transporter.sendMail({
      from: `"Sundram Portfolio" <${emailUser}>`,
      to: emailUser,
      replyTo: email,
      subject: `Portfolio Inquiry: ${subject} (${name})`,
      text: `New message from ${name} (${email})\nSubject: ${subject}\nReceived: ${sentAt} IST\n\n${message}`,
      html: buildAdminEmailHtml({ name, email, subject, message, sentAt }),
    })

    // 2. Confirmation auto-reply email to the sender (non-blocking if sender email bounces)
    try {
      await transporter.sendMail({
        from: `"${RESUME.name}" <${emailUser}>`,
        to: email,
        replyTo: emailUser,
        subject: `Received: ${subject}`,
        text: `Hi ${name},\n\nThanks for reaching out! I've received your message and will get back to you within 24 hours.\n\nSubject: ${subject}\nMessage:\n${message}\n\nBest,\n${RESUME.name}\n${RESUME.title} · Founder & CEO, ${RESUME.companyName}\n${RESUME.portfolioUrl}`,
        html: buildConfirmationEmailHtml({ name, subject, message }),
      })
    } catch (confirmError) {
      console.error('Confirmation email error:', confirmError)
    }

    return NextResponse.json({
      success: true,
      message: 'Message sent! Check your inbox for confirmation.',
    })
  } catch (error) {
    console.error('Contact email error:', error)
    const errCode = (error as { code?: string })?.code
    const errorMessage =
      errCode === 'EAUTH'
        ? 'Gmail authentication failed. Please update EMAIL_PASS with a valid 16-character App Password.'
        : 'Failed to send message. Please try again or email directly.'

    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    )
  }
}
