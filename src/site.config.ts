import type { SiteConfig } from "./types";

export const siteConfig: SiteConfig = {
	author: "Xiangyang Cui",
	date: {
		locale: "en-GB",
		options: {
			day: "numeric",
			month: "short",
			year: "numeric",
		},
	},
	description: "Research, publications and posts by Xiangyang Cui.",
	lang: "en-GB",
	ogLocale: "en_GB",
	title: "Xiangyang Cui",
};

export const menuLinks: { path: string; title: string }[] = [
	{
		path: "/",
		title: "Research",
	},
	{
		path: "/publications/",
		title: "Publications",
	},
	{
		path: "/posts/",
		title: "Archives",
	},
	{
		path: "/links/",
		title: "Links",
	},
];
