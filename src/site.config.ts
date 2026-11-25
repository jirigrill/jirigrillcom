import type { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
	url: "https://jirigrill.com/",
	title: "Jiří Grill",
	author: "Jiří Grill",
	description:
		"Hands-on IC engineer with 10+ years building enterprise data platforms and analytics products, and 2 years shipping production AI agents at Workday.",
	lang: "en",
	ogLocale: "en_US",
	showLogo: false,
	date: {
		options: {
			day: "numeric",
			month: "short",
			year: "numeric",
		},
	},
};
