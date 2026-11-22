import { type CollectionEntry, getCollection, render } from "astro:content";
import { formatPeriod } from "@/utils/experience";

export type Job = CollectionEntry<"experience"> & {
	Content: Awaited<ReturnType<typeof render>>["Content"];
	period: string;
};

export async function getExperience(): Promise<Job[]> {
	const entries = await getCollection("experience");
	const sorted = [...entries].sort((a, b) => b.data.start.localeCompare(a.data.start));

	return Promise.all(
		sorted.map(async (entry) => ({
			...entry,
			Content: (await render(entry)).Content,
			period: formatPeriod(entry.data.start, entry.data.end),
		})),
	);
}
