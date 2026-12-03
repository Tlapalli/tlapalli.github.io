import { getCollection } from 'astro:content'

/** The engine docs in reading order: Getting started, the guide, then the API reference (raw Markdown). */
export const docPages = async () => {
  const docs = (await getCollection('docs')).filter((d) => d.id.startsWith('docs/'))
  const rank = (id: string) => (id === 'docs/getting-started' ? 0 : id === 'docs/guide' ? 1 : 2)
  return docs.sort((a, b) => rank(a.id) - rank(b.id) || a.id.localeCompare(b.id))
}

export const text = (body: string) => new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
