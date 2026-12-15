import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.union([z.string().startsWith('/'), z.string().url(), image()]).optional(),
			author: z
				.enum(['Jeiel Miranda', 'Giovanna Miranda', 'Jeiel Miranda & Giovanna Miranda'])
				.default('Jeiel Miranda'),
		}),
});

export const collections = { blog };
