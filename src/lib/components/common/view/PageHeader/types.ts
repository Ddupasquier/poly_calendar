import type { Snippet } from "svelte";

export type PageHeaderProps = {
	title: string;
	subtitle?: string;
	actions?: Snippet;
};
