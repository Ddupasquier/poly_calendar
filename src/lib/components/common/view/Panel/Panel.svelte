<script lang="ts">
	import type { PanelProps } from "./types";

	let { title, description, children }: PanelProps = $props();
</script>

<section class="panel">
	<h2 class="panel__title">{title}</h2>
	{#if description}<p class="panel__description">{description}</p>{/if}
	<div class="panel__body">{@render children()}</div>
</section>

<style lang="scss">
	@use "./Panel.scss";
</style>
