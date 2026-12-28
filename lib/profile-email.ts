import { ENVELOPE, type Bias } from '@/lib/bias-profile'
import { BOOKING_URL, SITE_URL } from '@/lib/site'

const link = 'color:#0F766E'

const card = (bias: Bias, title: string, text: string) => `
<div style="border:1px solid #d1d5db;border-radius:8px;padding:18px 20px;margin:0 0 16px">
<p style="margin:0;font-size:18px;font-weight:bold;color:#0B2545">${title}</p>
<p style="margin:2px 0 10px;font-size:13px;color:#4b5563">${title === bias.name ? '' : `${bias.name}, `}Chapter ${bias.chapter}</p>
<p style="margin:0 0 12px">${text}</p>
<p style="margin:0;background:#E6F2F0;border-radius:6px;padding:12px 14px"><strong>Your Bias Buster: ${bias.buster}.</strong> ${bias.action}</p>
</div>`

const heading = (text: string) => `<h2 style="font-size:20px;color:#0B2545;margin:28px 0 12px">${text}</h2>`

/** firstName must already be cleaned: it goes into the page as is. */
export function renderProfileEmail(firstName: string, high: Bias[], moderate: Bias[]) {
  const intro = high.length
    ? `You answered A on ${high.length} of 10 questions. Those are the biases most likely to pull on you. Pick your top two and turn each one into a written rule while you’re calm.`
    : moderate.length
      ? 'None of the ten biases is a high risk for you right now. Moderate biases tend to grow when the pressure rises, though, so pick one or two of these to build a rule around.'
      : `None of the ten biases is likely to move you much today. Take the profile again once you’re actively shopping, and start with ${ENVELOPE.name} (Chapter ${ENVELOPE.chapter}). ${ENVELOPE.action}`

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;background:#ffffff">
<div style="max-width:600px;margin:0 auto;padding:32px 20px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.55;color:#1a1a1a">
<p style="margin:0 0 16px">Hi ${firstName},</p>
<p style="margin:0 0 16px">Here is the Personal Bias Profile you asked for.</p>
<p style="margin:0 0 16px">${intro}</p>
${high.length ? heading('Your highest-risk biases') + high.map((b) => card(b, b.buyer, b.summary)).join('') : ''}
${moderate.length ? heading('Biases to keep an eye on') + moderate.map((b) => card(b, b.name, b.watch)).join('') : ''}
<p style="margin:24px 0 16px">You can print the full <a href="${SITE_URL}/bias-buster-checklist" style="${link}">Bias Buster Checklist</a>. If you’d like help applying this to your own numbers, reply to this email or <a href="${BOOKING_URL}" style="${link}">book a free 30-minute call</a>.</p>
<p style="margin:0">Mo Phanor<br>Mortgage Decision Coach™<br>404-692-2444</p>
<div style="border-top:1px solid #d1d5db;margin-top:28px;padding-top:16px;font-size:13px;color:#4b5563">
<p style="margin:0 0 8px">Mo Phanor, Loan Officer, NMLS# 2420740. Loan Factory, NMLS# 320841. Licensed in Georgia. Equal Housing Opportunity.</p>
<p style="margin:0">You are getting this one email because someone entered this address at mophanor.com to receive these results. General education, not a psychological assessment, financial advice or a commitment to lend.</p>
</div>
</div>
</body>
</html>`
}
