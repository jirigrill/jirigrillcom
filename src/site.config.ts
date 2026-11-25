import type { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
	url: "https://jirigrill.com/",
	title: "Jiří Grill",
	author: "Jiří Grill",
	description:
		"Hands-on Senior Software Engineer (ex-Workday) building production LLM agent systems, safety guardrails, evaluation suites, and cloud data platforms.",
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
