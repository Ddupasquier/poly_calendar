<script lang="ts">
	import type { EmptyStateProps } from "./types";

	let { message }: EmptyStateProps = $props();
</script>

<p class="empty-state">{message}</p>

<style lang="scss">
	@use "./EmptyState.scss";
</style>
