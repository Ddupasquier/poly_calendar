<script lang="ts">
	import { pageTitle } from "$lib/config/site";
	import type { PageHeaderProps } from "./types";

	let { title, subtitle, actions }: PageHeaderProps = $props();
</script>

<svelte:head><title>{pageTitle(title)}</title></svelte:head>

<header class="page-header">
	<div class="page-header__copy">
		<h1 class="page-header__title">{title}</h1>
		{#if subtitle}<p class="page-header__subtitle">{subtitle}</p>{/if}
	</div>
	{#if actions}
		<div class="page-header__actions">{@render actions()}</div>
	{/if}
</header>

<style lang="scss">
	@use "./PageHeader.scss";
</style>
