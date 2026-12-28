import type { Snippet } from "svelte";

export type PanelProps = {
	title: string;
	description?: string;
	children: Snippet;
};
