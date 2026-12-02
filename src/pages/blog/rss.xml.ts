import type { APIContext } from 'astro'
import { href } from '../../href'
import { posts } from '../../blog'

// ponytail: hand-written RSS 2.0 (titles and summaries only); @astrojs/rss if we ever want full content in the feed.
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export async function GET({ site }: APIContext) {
  const url = (path: string) => new URL(href(path), site).href
  const items = (await posts())
    .map((p) => `<item><title>${esc(p.data.title)}</title><link>${url(`/blog/${p.id}/`)}</link><guid>${url(`/blog/${p.id}/`)}</guid><pubDate>${p.data.date.toUTCString()}</pubDate><description>${esc(p.data.description)}</description></item>`)
    .join('')
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Tlapalli blog</title><link>${url('/blog/')}</link><description>Notes from Tlapalli, a small game studio from Mexico, and its engine Ollin.</description>${items}</channel></rss>`
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}
