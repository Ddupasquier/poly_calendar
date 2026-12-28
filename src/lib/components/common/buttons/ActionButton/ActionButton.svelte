<script lang="ts">
	import LoadingSpinner from "$lib/components/common/feedback/LoadingSpinner/LoadingSpinner.svelte";
	import type { ActionButtonProps } from "./types";

	let {
		type = "button",
		variant = "secondary",
		size = "medium",
		fullWidth = false,
		busy = false,
		disabled = false,
		children,
		...attributes
	}: ActionButtonProps = $props();
</script>

<button
	{...attributes}
	{type}
	class={["action-button", fullWidth && "action-button--full"]}
	data-variant={variant}
	data-size={size}
	disabled={disabled || busy}
	aria-busy={busy || undefined}
>
	{#if busy}<LoadingSpinner />{/if}
	{@render children()}
</button>

<style lang="scss">
	@use "./ActionButton.scss";
</style>
