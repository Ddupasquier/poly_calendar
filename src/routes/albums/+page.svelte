<script lang="ts">
	import EmptyState from "$lib/components/common/feedback/EmptyState/EmptyState.svelte";
	import PageHeader from "$lib/components/common/view/PageHeader/PageHeader.svelte";
</script>

<PageHeader title="Albums" />
<EmptyState message="You can’t add photos yet. This page isn’t built." />
