<script lang="ts">
	import "../styles/app.scss";
	import { goto } from "$app/navigation";
	import { page } from "$app/state";
	import AppNavigation from "$lib/components/app/AppNavigation/AppNavigation.svelte";
	import ToastRegion from "$lib/components/app/ToastRegion/ToastRegion.svelte";
	import { PUBLIC_PATHS } from "$lib/config/navigation";
	import { SITE_DESCRIPTION, SITE_NAME } from "$lib/config/site";
	import { signOut } from "$lib/utils/auth/authentication";
	import { applySavedTheme } from "$lib/utils/theme/theme";
	import type { LayoutProps } from "./$types";

	let { data, children }: LayoutProps = $props();

	const showNavigation = $derived(
		data.user !== null && !PUBLIC_PATHS.includes(page.url.pathname),
	);

	applySavedTheme();

	async function leave() {
		await signOut();
		await goto("/login", { invalidateAll: true });
	}
</script>

<svelte:head>
	<title>{SITE_NAME}</title>
	<meta name="description" content={SITE_DESCRIPTION} />
</svelte:head>

<div class={["layout", showNavigation && "layout--with-navigation"]}>
	{#if showNavigation}
		<a class="layout__skip" href="#main">Skip to content</a>
		<AppNavigation currentPath={page.url.pathname} onsignout={leave} />
	{/if}
	<main id="main" class="layout__main" tabindex="-1">
		{@render children()}
	</main>
</div>
<ToastRegion />

<style lang="scss">
	@use "./layout.scss";
</style>
