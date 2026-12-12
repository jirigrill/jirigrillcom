import { getEntry } from "astro:content";
import type { APIRoute } from "astro";
import { getExperience } from "@/data/experience";
import { formatPostDate, getWritingPosts } from "@/data/writing";
import { siteConfig } from "@/site.config";

function markdownToPlainText(markdown: string): string {
	return markdown
		.trim()
		.replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, "$1 ($2)")
		.replace(/\*\*([^*]+)\*\*/g, "$1")
		.replace(/`([^`]+)`/g, "$1");
}

export const GET: APIRoute = async () => {
	const [aboutEntry, cvEntry, jobs, posts] = await Promise.all([
		getEntry("about", "about"),
		getEntry("cv", "summary"),
		getExperience(),
		getWritingPosts(),
	]);

	if (!aboutEntry || !cvEntry) {
		throw new Error("Missing required content/about.md or content/cv/summary.md");
	}

	const about = aboutEntry.data;
	const cv = cvEntry.data;

	const lines: string[] = [
		`# ${siteConfig.author}`,
		"",
		`> ${cv.title} · ${cv.location}`,
		...(cv.headline && cv.headline !== cv.title ? [`> ${cv.headline}`] : []),
		"",
		markdownToPlainText(cvEntry.body ?? ""),
		"",
		"## Links",
		`- Website: ${siteConfig.url.replace(/\/$/, "")}`,
		`- CV: ${new URL("/cv", siteConfig.url).href}`,
		`- CV PDF: ${new URL("/jiri-grill-cv.pdf", siteConfig.url).href}`,
		...about.links.map(({ label, href }) => {
			const cleanHref = href.startsWith("mailto:") ? href.slice("mailto:".length) : href;
			const linkLabel = href.startsWith("mailto:") ? "Email" : label;
			return `- ${linkLabel}: ${cleanHref}`;
		}),
		"",
	];

	if (cv.availability) {
		lines.push("## Target Roles & Availability", `- ${cv.availability}`, "");
	}

	if (cv.coreStack.length > 0) {
		lines.push("## Core Stack");
		for (const { area, tools } of cv.coreStack) {
			lines.push(`- ${area}: ${tools}`);
		}
		lines.push("");
	}

	lines.push("## Work Experience", "");
	for (const job of jobs) {
		const loc = job.data.location ? ` · ${job.data.location}` : "";
		lines.push(`### ${job.data.role} · ${job.data.company} (${job.period}${loc})`);
		lines.push(job.data.summary);
		lines.push("");
		if (job.body) {
			lines.push(markdownToPlainText(job.body));
			lines.push("");
		}
		if (job.data.stack.length > 0) {
			lines.push(`Stack: ${job.data.stack.join(", ")}`);
			lines.push("");
		}
	}

	if (cv.education) {
		lines.push("## Education", `- ${cv.education}`, "");
	}

	if (posts.length > 0) {
		lines.push("## Writing");
		for (const post of posts) {
			const url = new URL(`/writing/${post.id}`, siteConfig.url).href;
			lines.push(`- ${post.data.title} (${formatPostDate(post.data.pubDate)}): ${url}`);
		}
		lines.push("");
	}

	return new Response(lines.join("\n"), {
		headers: {
			"Content-Type": "text/plain; charset=utf-8",
		},
	});
};
