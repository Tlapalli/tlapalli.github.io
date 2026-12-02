import { getCollection } from 'astro:content'

/** Every post, newest first. */
export const posts = async () => (await getCollection('blog')).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())

export const formatDate = (d: Date) => d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })
