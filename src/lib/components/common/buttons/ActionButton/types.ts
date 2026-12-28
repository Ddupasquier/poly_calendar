import type { Snippet } from "svelte";
import type { HTMLButtonAttributes } from "svelte/elements";

export type ActionButtonProps = HTMLButtonAttributes & {
	variant?: "primary" | "secondary" | "danger" | "ghost";
	size?: "medium" | "small";
	fullWidth?: boolean;
	/** Shows a spinner and blocks a second press while work is under way. */
	busy?: boolean;
	children: Snippet;
};
