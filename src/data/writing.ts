import { type CollectionEntry, getCollection } from "astro:content";

export type WritingEntry = CollectionEntry<"writing">;

export async function getWritingPosts(): Promise<WritingEntry[]> {
	const posts = await getCollection("writing", ({ data }) => !data.draft);
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function formatPostDate(date: Date): string {
	return date.toLocaleDateString("en-US", {
		day: "numeric",
		month: "short",
		year: "numeric",
	});
}
