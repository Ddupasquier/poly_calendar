<script lang="ts">
	import GoogleG from "$lib/assets/icons/GoogleG/GoogleG.svelte";
	import ActionButton from "$lib/components/common/buttons/ActionButton/ActionButton.svelte";
	import StatusMessage from "$lib/components/common/feedback/StatusMessage/StatusMessage.svelte";
	import { continueWithGoogle } from "$lib/utils/auth/authentication";
	import { connectGoogleCalendar } from "$lib/utils/calendar/calendarAccess";
	import type { GoogleConnectionPromptProps } from "./types";

	let { user, expired, onconnected }: GoogleConnectionPromptProps = $props();

	let connecting = $state(false);
	let failure = $state<string | null>(null);

	async function connect() {
		connecting = true;
		failure = null;
		// An expired permission needs a fresh one, so this always visits Google.
		const outcome = expired
			? await continueWithGoogle()
			: await connectGoogleCalendar(user);
		if (!outcome.ok) {
			failure = outcome.message;
			connecting = false;
		} else if (!expired) onconnected();
	}
</script>

{#if failure}<StatusMessage tone="danger">{failure}</StatusMessage>{/if}
<StatusMessage
	title={expired ? "Reconnect Google Calendar" : "Connect Google Calendar"}
>
	{#if expired}
		Google’s permission lasts about an hour. Reconnect to see your events.
	{:else}
		See your Google calendars here. The app only reads them and never changes an
		event. Use the Google account with the same email as this one.
	{/if}
	{#snippet actions()}
		<ActionButton variant="primary" busy={connecting} onclick={connect}>
			<GoogleG />
			{expired ? "Reconnect" : "Connect"}
		</ActionButton>
	{/snippet}
</StatusMessage>
