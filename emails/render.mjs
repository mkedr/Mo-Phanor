import { BOOKING_URL } from './guide-series.mjs'

const link = 'color:#1d6f65'

/** `{{{...}}}` parts are filled in by Resend when each email is sent. */
export function renderEmail({ preview, body, button }, mailingAddress) {
  const paragraphs = body.map((text) => `<p style="margin:0 0 18px">${text}</p>`).join('\n')
  const action = button
    ? `<p style="margin:28px 0"><a href="${button.url}" style="display:inline-block;background:#0B2545;color:#ffffff;text-decoration:none;font-weight:bold;padding:14px 26px;border-radius:6px">${button.label}</a></p>`
    : ''
  const bookingLine =
    button?.url === BOOKING_URL
      ? ''
      : `<p style="margin:0 0 18px"><a href="${BOOKING_URL}" style="${link}">Book a free 30-minute call</a></p>`

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;background:#ffffff">
<div style="display:none;max-height:0;overflow:hidden">${preview}</div>
<div style="max-width:560px;margin:0 auto;padding:32px 20px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;color:#1a1a1a">
<p style="margin:0 0 18px">Hi {{{FIRST_NAME_OR_THERE}}},</p>
${paragraphs}
${action}
<p style="margin:28px 0 18px">Mo Phanor<br>Mortgage Decision Coach™<br>404-692-2444</p>
${bookingLine}
<div style="border-top:1px solid #d1d5db;margin-top:32px;padding-top:18px;font-size:13px;color:#4b5563">
<p style="margin:0 0 10px">Mo Phanor, Loan Officer, NMLS# 2420740. Loan Factory, NMLS# 320841. Licensed in Georgia. Equal Housing Opportunity.</p>
<p style="margin:0 0 10px">This is general education, not financial or legal advice, a loan offer or a commitment to lend.</p>
<p style="margin:0">You are getting this because you requested the free guide at mophanor.com.<br>${mailingAddress}<br><a href="{{{RESEND_UNSUBSCRIBE_URL}}}" style="${link}">Unsubscribe</a></p>
</div>
</div>
</body>
</html>`
}
