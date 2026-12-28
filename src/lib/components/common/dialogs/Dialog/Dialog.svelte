<script lang="ts">
	import type { DialogProps } from "./types";

	// The native dialog moves focus inside, contains it, closes on Escape and
	// returns focus to whatever opened it.
	let {
		open = $bindable(),
		title,
		description,
		children,
		footer,
	}: DialogProps = $props();

	const id = $props.id();
	let element: HTMLDialogElement | undefined = $state();

	$effect(() => {
		if (open && !element?.open) element?.showModal();
		else if (!open && element?.open) element.close();
	});
</script>

<dialog
	bind:this={element}
	class="dialog"
	aria-labelledby="{id}-title"
	aria-describedby={description ? `${id}-description` : undefined}
	onclose={() => (open = false)}
>
	<header class="dialog__header">
		<h2 id="{id}-title" class="dialog__title">{title}</h2>
		<button
			type="button"
			class="dialog__close"
			aria-label="Close"
			onclick={() => (open = false)}
		>
			×
		</button>
	</header>
	{#if description}
		<p id="{id}-description" class="dialog__description">{description}</p>
	{/if}
	<div class="dialog__content">{@render children()}</div>
	{#if footer}<footer class="dialog__footer">{@render footer()}</footer>{/if}
</dialog>

<style lang="scss">
	@use "./Dialog.scss";
</style>
