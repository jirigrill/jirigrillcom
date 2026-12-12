import { satteri } from "@astrojs/markdown-satteri";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwind from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import expressiveCode from "astro-expressive-code";
import robotsTxt from "astro-robots-txt";
import webmanifest from "astro-webmanifest";
import { siteConfig } from "./src/site.config";

export default defineConfig({
	site: siteConfig.url,
	redirects: {
		"/blog": "/writing",
		"/blog/[slug]": "/writing/[slug]",
	},
	markdown: {
		processor: satteri({
			hastPlugins: [
				{
					name: "external-links",
					element: {
						filter: ["a"],
						visit(node, ctx) {
							const href = node.properties?.href;
							if (typeof href === "string" && /^https?:\/\//.test(href)) {
								ctx.setProperty(node, "target", "_blank");
								ctx.setProperty(node, "rel", "noopener noreferrer");
							}
						},
					},
				},
			],
		}),
	},
	integrations: [
		expressiveCode({
			themes: ["catppuccin-latte", "catppuccin-mocha"],
			themeCssSelector: (theme) => `[data-theme='${theme.type}']`,
			defaultProps: {
				frame: "none",
			},
			styleOverrides: {
				borderRadius: "0.5rem",
				codeFontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
			},
		}),
		mdx(),
		sitemap(),
		robotsTxt(),
		webmanifest({
			name: siteConfig.title,
			description: siteConfig.description,
			lang: siteConfig.lang,
			icon: "public/icon.svg",
			icons: [
				{
					src: "icons/apple-touch-icon.png",
					sizes: "180x180",
					type: "image/png",
				},
				{
					src: "icons/icon-192.png",
					sizes: "192x192",
					type: "image/png",
				},
				{
					src: "icons/icon-512.png",
					sizes: "512x512",
					type: "image/png",
				},
			],
			start_url: "/",
			background_color: "#1e1e2e",
			theme_color: "#cba6f7",
			display: "standalone",
			config: {
				insertFaviconLinks: false,
				insertThemeColorMeta: false,
				insertManifestLink: false,
			},
		}),
	],
	vite: {
		plugins: [tailwind()],
	},
});
