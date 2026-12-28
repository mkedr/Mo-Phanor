// Puts the guide emails into Resend and creates the automation that sends them.
//
//   Look at the emails:  node scripts/setup-guide-emails.mjs --preview <folder>
//   Set them up:         RESEND_API_KEY=... EMAIL_FROM="Mo Phanor <mo@mophanor.com>" \
//                        MAILING_ADDRESS="..." node scripts/setup-guide-emails.mjs
//
// Running it again updates the words. The automation is created switched off: check it in Resend, switch it on
// there, then set GUIDE_EMAILS_ON in lib/follow-up.ts.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { guideSeries } from '../emails/guide-series.mjs'
import { renderEmail } from '../emails/render.mjs'

const EVENT = 'guide.requested'
const AUTOMATION = 'Free guide follow-up'

const previewAt = process.argv.indexOf('--preview')
if (previewAt > -1) {
  const folder = process.argv[previewAt + 1]
  if (!folder) throw new Error('Name a folder after --preview')
  mkdirSync(folder, { recursive: true })
  for (const email of guideSeries) {
    const html = renderEmail(email, '[Mailing address]').replace('{{{FIRST_NAME_OR_THERE}}}', 'Dana')
    writeFileSync(join(folder, `${email.alias}.html`), html)
  }
  console.log(`Saved ${guideSeries.length} emails in ${folder}`)
  process.exit()
}

const { RESEND_API_KEY, EMAIL_FROM, MAILING_ADDRESS } = process.env
if (!RESEND_API_KEY || !EMAIL_FROM || !MAILING_ADDRESS) {
  // The law on commercial email (CAN-SPAM) requires a postal address in every one.
  throw new Error('Set RESEND_API_KEY, EMAIL_FROM and MAILING_ADDRESS')
}

async function resend(method, path, body) {
  const response = await fetch(`https://api.resend.com${path}`, {
    method,
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  })
  await new Promise((done) => setTimeout(done, 600)) // stay under Resend's rate limit
  if (response.status === 404 && method === 'GET') return null
  if (!response.ok) throw new Error(`${method} ${path}: ${response.status} ${await response.text()}`)
  return response.json()
}

for (const email of guideSeries) {
  const template = {
    name: email.alias,
    alias: email.alias,
    from: EMAIL_FROM,
    reply_to: 'talktomo@mophanor.com',
    subject: email.subject,
    html: renderEmail(email, MAILING_ADDRESS),
    variables: [{ key: 'FIRST_NAME_OR_THERE', type: 'string', fallback_value: 'there' }],
  }
  const existing = await resend('GET', `/templates/${email.alias}`)
  const { id } = existing
    ? await resend('PATCH', `/templates/${email.alias}`, template)
    : await resend('POST', '/templates', template)
  await resend('POST', `/templates/${id}/publish`)
  console.log(`Published ${email.alias}`)
}

const automations = await resend('GET', '/automations?limit=100')
if (automations.data.some(({ name }) => name === AUTOMATION)) {
  console.log('The automation is already there, so only the words were updated.')
  process.exit()
}

const steps = [
  { key: 'start', type: 'trigger', config: { event_name: EVENT } },
  // Someone who requests the guide twice gets the series once.
  { key: 'once', type: 'skip_repeats', config: { skip: 'always' } },
  ...guideSeries.flatMap(({ alias, wait }) => [
    ...(wait ? [{ key: `wait-${alias}`, type: 'delay', config: { duration: wait } }] : []),
    {
      key: alias,
      type: 'send_email',
      config: { template: { id: alias, variables: { FIRST_NAME_OR_THERE: { var: 'event.firstName' } } } },
    },
  ]),
]
const connections = steps.slice(1).map((step, i) => ({ from: steps[i].key, to: step.key }))
await resend('POST', '/automations', { name: AUTOMATION, status: 'disabled', steps, connections })
console.log('Created the automation, switched off.')
