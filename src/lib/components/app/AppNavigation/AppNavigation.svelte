<script lang="ts">
	import { MAIN_NAVIGATION } from "$lib/config/navigation";
	import { SITE_NAME } from "$lib/config/site";
	import type { AppNavigationProps } from "./types";

	let { currentPath, onsignout }: AppNavigationProps = $props();

	// On narrow screens the links fold behind Menu, and fold again after a move.
	let menuOpen = $state(false);
	let signingOut = $state(false);

	$effect(() => {
		void currentPath;
		menuOpen = false;
	});

	async function handleSignOut() {
		signingOut = true;
		await onsignout();
		signingOut = false;
	}
</script>

<div class="app-navigation">
	<div class="app-navigation__top">
		<a class="app-navigation__brand" href="/">{SITE_NAME}</a>
		<button
			type="button"
			class="app-navigation__menu"
			aria-expanded={menuOpen}
			aria-controls="main-navigation"
			onclick={() => (menuOpen = !menuOpen)}
		>
			{menuOpen ? "Close" : "Menu"}
		</button>
	</div>
	<nav
		id="main-navigation"
		class={["app-navigation__links", menuOpen && "app-navigation__links--open"]}
		aria-label="Main"
	>
		<ul class="app-navigation__list">
			{#each MAIN_NAVIGATION as link (link.href)}
				<li>
					<a
						class="app-navigation__link"
						href={link.href}
						aria-current={currentPath === link.href ? "page" : undefined}
					>
						{link.label}
					</a>
				</li>
			{/each}
		</ul>
		<button
			type="button"
			class="app-navigation__link app-navigation__sign-out"
			disabled={signingOut}
			onclick={handleSignOut}
		>
			Sign out
		</button>
	</nav>
</div>

<style lang="scss">
	@use "./AppNavigation.scss";
</style>
