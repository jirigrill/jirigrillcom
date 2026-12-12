import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { getWritingPosts } from "@/data/writing";
import { siteConfig } from "@/site.config";

export const GET: APIRoute = async (context) => {
	const posts = await getWritingPosts();

	return rss({
		title: `${siteConfig.title} · Writing`,
		description: siteConfig.description,
		site: context.site ?? siteConfig.url,
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.pubDate,
			link: `/writing/${post.id}/`,
		})),
	});
};
