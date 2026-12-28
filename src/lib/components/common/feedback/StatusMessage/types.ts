import type { Snippet } from "svelte";

export type StatusMessageProps = {
	tone?: "info" | "success" | "warning" | "danger";
	title?: string;
	children: Snippet;
	actions?: Snippet;
};
