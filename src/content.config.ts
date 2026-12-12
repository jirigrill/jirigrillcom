import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const about = defineCollection({
	loader: glob({ base: "./content", pattern: "about.md" }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		headline: z.string(),
		location: z.string(),
		availability: z.string().optional(),
		education: z.string().optional(),
		coreStack: z
			.array(
				z.object({
					area: z.string(),
					tools: z.string(),
				}),
			)
			.default([]),
		links: z
			.array(
				z.object({
					label: z.string(),
					href: z.string(),
					printLabel: z.string().optional(),
				}),
			)
			.default([]),
	}),
});

const outsideWork = defineCollection({
	loader: glob({ base: "./content", pattern: "outside-work.md" }),
	schema: z.object({
		title: z.string(),
		interests: z.array(z.string()).default([]),
	}),
});

const experience = defineCollection({
	loader: glob({ base: "./content/experience", pattern: "**/*.{md,mdx}" }),
	schema: z.object({
		role: z.string().max(60),
		company: z.string(),
		companyUrl: z.url().optional(),
		start: z.string().regex(/^\d{4}(-\d{2})?$/),
		end: z
			.string()
			.regex(/^\d{4}(-\d{2})?$/)
			.optional(),
		location: z.string().optional(),
		stack: z.array(z.string()).default([]),
		summary: z.string(),
	}),
});

const blog = defineCollection({
	loader: glob({ base: "./content/blog", pattern: "**/*.{md,mdx}" }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		tags: z.array(z.string()).default([]),
		draft: z.boolean().default(false),
	}),
});

export const collections = { about, outsideWork, experience, blog };
