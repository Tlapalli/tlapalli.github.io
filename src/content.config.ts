import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
	docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
	// Studio blog: one Markdown file per post in src/content/blog; the file name is the URL.
	blog: defineCollection({
		loader: glob({ pattern: '*.md', base: './src/content/blog' }),
		schema: z.object({ title: z.string(), description: z.string(), date: z.coerce.date() }),
	}),
};
