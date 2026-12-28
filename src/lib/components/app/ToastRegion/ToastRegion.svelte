<script lang="ts">
	import { dismissToast, toasts } from "$lib/state/toasts.svelte";
</script>

<div class="toast-region" role="status" aria-live="polite">
	{#each toasts as toast (toast.id)}
		<div class="toast-region__toast" data-tone={toast.tone}>
			<span>{toast.message}</span>
			<button
				type="button"
				class="toast-region__dismiss"
				aria-label="Dismiss"
				onclick={() => dismissToast(toast.id)}
			>
				×
			</button>
		</div>
	{/each}
</div>

<style lang="scss">
	@use "./ToastRegion.scss";
</style>
