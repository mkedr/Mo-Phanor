import { del, list, put } from '@vercel/blob'

// Files in this Blob store can be opened by anyone who has their address, so each form
// submission is saved under a random, unguessable name. Never send these addresses to the browser.

type Folder = 'subscriptions' | 'downloads'

// Older versions of the site kept every submission in one file at a predictable address.
const LEGACY_FILES: Record<Folder, string> = {
  subscriptions: 'subscriptions/newsletter-subscribers.json',
  downloads: 'downloads/guide-downloads.json',
}

async function listFolder(folder: Folder) {
  const files: { url: string; pathname: string }[] = []
  let cursor: string | undefined
  do {
    const page = await list({ prefix: `${folder}/`, cursor })
    files.push(...page.blobs)
    cursor = page.hasMore ? page.cursor : undefined
  } while (cursor)
  return files
}

async function readFile(url: string) {
  const response = await fetch(url, { cache: 'no-store' })
  if (!response.ok) throw new Error(`Could not read stored submissions (${response.status})`)
  return response.json()
}

const saveFile = (folder: Folder, data: unknown) =>
  put(`${folder}/entry.json`, JSON.stringify(data), {
    access: 'public',
    contentType: 'application/json',
    addRandomSuffix: true,
  })

/** Copies the old predictable file to an unguessable address, then deletes the original. */
async function moveLegacyFile(folder: Folder) {
  const legacy = (await listFolder(folder)).find((file) => file.pathname === LEGACY_FILES[folder])
  if (!legacy) return
  await saveFile(folder, await readFile(legacy.url))
  await del(legacy.url)
}

export async function saveSubmission(folder: Folder, submission: object) {
  await saveFile(folder, submission)
  try {
    await moveLegacyFile(folder)
  } catch (error) {
    console.error('Could not move the old submissions file:', error)
  }
}

export async function readSubmissions<T extends { id: string }>(folder: Folder): Promise<T[]> {
  await moveLegacyFile(folder)
  const contents = await Promise.all((await listFolder(folder)).map((file) => readFile(file.url)))
  // The map removes duplicates in case two requests moved the old file at the same moment.
  return [...new Map((contents.flat() as T[]).map((entry) => [entry.id, entry])).values()]
}
