import type { Snippet } from "svelte";

export type DialogProps = {
	open: boolean;
	title: string;
	description?: string;
	children: Snippet;
	footer?: Snippet;
};
