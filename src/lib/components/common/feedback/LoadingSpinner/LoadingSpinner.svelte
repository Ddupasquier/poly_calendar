<script lang="ts">
	import type { LoadingSpinnerProps } from "./types";

	let { label }: LoadingSpinnerProps = $props();
</script>

<span class="loading-spinner" role={label ? "status" : undefined}>
	<span class="loading-spinner__ring" aria-hidden="true"></span>
	{#if label}<span>{label}</span>{/if}
</span>

<style lang="scss">
	@use "./LoadingSpinner.scss";
</style>
