<script lang="ts">
	import type { StatusMessageProps } from "./types";

	let {
		tone = "info",
		title,
		children,
		actions,
	}: StatusMessageProps = $props();
</script>

<div
	class="status-message"
	data-tone={tone}
	role={tone === "danger" ? "alert" : "status"}
>
	{#if title}<p class="status-message__title">{title}</p>{/if}
	<div>{@render children()}</div>
	{#if actions}
		<div class="status-message__actions">{@render actions()}</div>
	{/if}
</div>

<style lang="scss">
	@use "./StatusMessage.scss";
</style>
