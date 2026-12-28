<script lang="ts">
	import StatusMessage from "$lib/components/common/feedback/StatusMessage/StatusMessage.svelte";
	import PageHeader from "$lib/components/common/view/PageHeader/PageHeader.svelte";
	import type { PageProps } from "./$types";

	let { data }: PageProps = $props();
</script>

<PageHeader title="Confirm your email" />
{#if data.outcome.ok}
	<StatusMessage tone="success" title="Your email is confirmed">
		<a href="/calendar" data-sveltekit-reload>Go to your calendar</a>
	</StatusMessage>
{:else}
	<StatusMessage tone="danger" title="Your email isn’t confirmed">
		{data.outcome.message}
		<a href="/login">Go to sign in</a>
	</StatusMessage>
{/if}
