<script lang="ts">
	import Chevron from "$lib/assets/icons/Chevron/Chevron.svelte";
	import LoadingSpinner from "$lib/components/common/feedback/LoadingSpinner/LoadingSpinner.svelte";
	import TabNavigation from "$lib/components/common/navigation/TabNavigation/TabNavigation.svelte";
	import type { CalendarToolbarProps } from "./types";

	let {
		view,
		viewLinks,
		periodLabel,
		earlierHref,
		todayHref,
		laterHref,
		loading,
	}: CalendarToolbarProps = $props();
</script>

<div class="calendar-toolbar">
	<nav
		class="calendar-toolbar__moves"
		aria-label="Choose dates"
		data-sveltekit-noscroll
		data-sveltekit-preload-data="off"
	>
		<a class="calendar-toolbar__move" href={earlierHref} aria-label="Earlier">
			<Chevron direction="left" />
		</a>
		<a class="calendar-toolbar__move" href={todayHref}>Today</a>
		<a class="calendar-toolbar__move" href={laterHref} aria-label="Later">
			<Chevron direction="right" />
		</a>
	</nav>
	<h2 class="calendar-toolbar__period" aria-live="polite">{periodLabel}</h2>
	{#if loading}<LoadingSpinner label="Loading events" />{/if}
	<div class="calendar-toolbar__views">
		<TabNavigation label="Calendar views" tabs={viewLinks} current={view} />
	</div>
</div>

<style lang="scss">
	@use "./CalendarToolbar.scss";
</style>
