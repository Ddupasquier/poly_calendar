<script lang="ts">
	import type { ToggleSwitchProps } from "./types";

	let {
		label,
		description,
		checked,
		disabled = false,
		onchange,
	}: ToggleSwitchProps = $props();

	const id = $props.id();
</script>

<div class="toggle-switch">
	<div class="toggle-switch__copy">
		<span id="{id}-label" class="toggle-switch__label">{label}</span>
		{#if description}
			<span id="{id}-description" class="toggle-switch__description">
				{description}
			</span>
		{/if}
	</div>
	<button
		type="button"
		role="switch"
		class="toggle-switch__button"
		aria-checked={checked}
		aria-labelledby="{id}-label"
		aria-describedby={description ? `${id}-description` : undefined}
		{disabled}
		onclick={() => onchange(!checked)}
	>
		<span class="toggle-switch__state" aria-hidden="true">
			{checked ? "On" : "Off"}
		</span>
		<span class="toggle-switch__track" aria-hidden="true"></span>
	</button>
</div>

<style lang="scss">
	@use "./ToggleSwitch.scss";
</style>
