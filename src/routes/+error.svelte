<script lang="ts">
	import { page } from "$app/state";
	import StatusMessage from "$lib/components/common/feedback/StatusMessage/StatusMessage.svelte";
	import PageHeader from "$lib/components/common/view/PageHeader/PageHeader.svelte";

	const missing = $derived(page.status === 404);
</script>

<PageHeader title={missing ? "Page not found" : "Something went wrong"} />
<StatusMessage tone={missing ? "info" : "danger"}>
	{#if missing}
		There’s nothing at this address.
	{:else}
		This page didn’t open. Reload it to try again.
	{/if}
	<a href="/calendar">Go to your calendar</a>
</StatusMessage>
