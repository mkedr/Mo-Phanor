import { createHmac } from 'node:crypto'
import { del, head, list, put } from '@vercel/blob'

// Anyone can type any address into the "Email my results" form, so these daily limits stop it from being used to
// flood someone's inbox or use up the site's email allowance. Days are counted in UTC.
const PER_ADDRESS = 3
const PER_VISITOR = 10 // People on the same Wi-Fi count as one visitor.
const SITE_TOTAL = 50

const FOLDER = 'email-limits/'

// Files in this store are public, so the names hold a keyed code instead of the address itself.
const code = (value: string) =>
  createHmac('sha256', process.env.BLOB_READ_WRITE_TOKEN ?? '').update(value).digest('hex').slice(0, 32)

/** Takes the next free numbered file. The store refuses a second file with the same name, so two requests can't share one. */
async function takeSlot(prefix: string, used: number, max: number) {
  for (let slot = used + 1; slot <= max; slot++) {
    const pathname = `${prefix}${slot}`
    try {
      await put(pathname, '1', { access: 'public', contentType: 'text/plain' })
      return true
    } catch (error) {
      // If the file isn't there, the store itself failed.
      await head(pathname).catch(() => {
        throw error
      })
    }
  }
  return false
}

/** Counts one results email. Returns false once a daily limit is reached, and throws if the limits can't be checked. */
export async function countResultsEmail(email: string, visitor: string): Promise<boolean> {
  const today = `${FOLDER}${new Date().toISOString().slice(0, 10)}/`
  const { blobs } = await list({ prefix: FOLDER })

  const old = blobs.filter(({ pathname }) => !pathname.startsWith(today))
  if (old.length) {
    await del(old.map(({ url }) => url)).catch((error) => console.error('Could not delete old email limits:', error))
  }

  const toAddress = `${today}to-${code(email.toLowerCase())}-`
  const fromVisitor = `${today}from-${code(visitor)}-`
  const count = (prefix: string) => blobs.filter(({ pathname }) => pathname.startsWith(prefix)).length
  const [address, person] = [count(toAddress), count(fromVisitor)]

  if (address >= PER_ADDRESS || person >= PER_VISITOR || count(`${today}to-`) >= SITE_TOTAL) return false
  return (await takeSlot(fromVisitor, person, PER_VISITOR)) && (await takeSlot(toAddress, address, PER_ADDRESS))
}
