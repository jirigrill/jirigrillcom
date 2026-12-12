import { type CollectionEntry, getCollection } from "astro:content";

export type BlogEntry = CollectionEntry<"blog">;

export async function getBlogPosts(): Promise<BlogEntry[]> {
	const posts = await getCollection("blog", ({ data }) => !data.draft);
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function formatPostDate(date: Date): string {
	return date.toLocaleDateString("en-US", {
		day: "numeric",
		month: "short",
		year: "numeric",
	});
}
