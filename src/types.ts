export interface SiteConfig {
	author: string;
	date: {
		options: Intl.DateTimeFormatOptions;
	};
	description: string;
	lang: string;
	ogLocale: string;
	showLogo: boolean;
	title: string;
	url: string;
}

export interface SiteMeta {
	articleDate?: string | undefined;
	description?: string;
	noindex?: boolean | undefined;
	ogImage?: string | undefined;
	personSchema?: Record<string, unknown> | undefined;
	title: string;
}
