import { getEntry } from "astro:content";
import type { APIRoute } from "astro";
import { formatPostDate, getBlogPosts } from "@/data/blog";
import { getExperience } from "@/data/experience";
import { siteConfig } from "@/site.config";

function markdownToPlainText(markdown: string): string {
	return markdown
		.trim()
		.replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, "$1 ($2)")
		.replace(/\*\*([^*]+)\*\*/g, "$1")
		.replace(/`([^`]+)`/g, "$1");
}

export const GET: APIRoute = async () => {
	const [aboutEntry, jobs, posts] = await Promise.all([
		getEntry("about", "about"),
		getExperience(),
		getBlogPosts(),
	]);

	if (!aboutEntry) {
		throw new Error("Missing required content/about.md");
	}

	const about = aboutEntry.data;

	const lines: string[] = [
		`# ${siteConfig.author}`,
		"",
		`> ${about.title} · ${about.location}`,
		...(about.headline && about.headline !== about.title ? [`> ${about.headline}`] : []),
		"",
		markdownToPlainText(aboutEntry.body ?? ""),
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

	if (about.availability) {
		lines.push("## Target Roles & Availability", `- ${about.availability}`, "");
	}

	if (about.coreStack.length > 0) {
		lines.push("## Core Stack");
		for (const { area, tools } of about.coreStack) {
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

	if (about.education) {
		lines.push("## Education", `- ${about.education}`, "");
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
