<script lang="ts">
	import { invalidateAll } from "$app/navigation";
	import { page } from "$app/state";
	import ActionButton from "$lib/components/common/buttons/ActionButton/ActionButton.svelte";
	import StatusMessage from "$lib/components/common/feedback/StatusMessage/StatusMessage.svelte";
	import TabNavigation from "$lib/components/common/navigation/TabNavigation/TabNavigation.svelte";
	import PageHeader from "$lib/components/common/view/PageHeader/PageHeader.svelte";
	import ProfileDetails from "$lib/components/profile/ProfileDetails/ProfileDetails.svelte";
	import ProfileSettings from "$lib/components/profile/ProfileSettings/ProfileSettings.svelte";
	import { applyTheme } from "$lib/utils/theme/theme";
	import type { PageProps } from "./$types";

	const TABS = [
		{ id: "profile", label: "Profile", href: "/profile?tab=profile" },
		{ id: "settings", label: "Settings", href: "/profile?tab=settings" },
	];

	let { data }: PageProps = $props();

	const tab = $derived(
		page.url.searchParams.get("tab") === "settings" ? "settings" : "profile",
	);

	// A theme chosen on another device arrives with the account's settings.
	$effect(() => {
		if (data.settings)
			applyTheme(data.settings.theme_dark_mode_enabled === true);
	});
</script>

<div class="profile-page">
	<PageHeader title={tab === "settings" ? "Settings" : "Profile"} />
	<TabNavigation label="Profile sections" tabs={TABS} current={tab} />

	{#if !data.profile || !data.settings}
		<StatusMessage tone="danger" title="Your profile didn’t load">
			Check your connection, then try again.
			{#snippet actions()}
				<ActionButton onclick={() => invalidateAll()}>Try again</ActionButton>
			{/snippet}
		</StatusMessage>
	{:else if tab === "settings"}
		<ProfileSettings user={data.user} settings={data.settings} />
	{:else}
		<ProfileDetails user={data.user} profile={data.profile} />
	{/if}
</div>

<style lang="scss">
	@use "./page.scss";
</style>
