<script lang="ts">
	import type { TabNavigationProps } from "./types";

	// Each tab is a real link, so a view can be bookmarked and reopened.
	let { label, tabs, current }: TabNavigationProps = $props();
</script>

<nav aria-label={label}>
	<ul class="tab-navigation">
		{#each tabs as tab (tab.id)}
			<li>
				<a
					class="tab-navigation__link"
					href={tab.href}
					aria-current={tab.id === current ? "page" : undefined}
					data-sveltekit-noscroll
					data-sveltekit-preload-data="off"
				>
					{tab.label}
				</a>
			</li>
		{/each}
	</ul>
</nav>

<style lang="scss">
	@use "./TabNavigation.scss";
</style>
