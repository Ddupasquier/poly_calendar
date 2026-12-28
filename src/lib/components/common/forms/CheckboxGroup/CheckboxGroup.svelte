<script lang="ts">
	import type { CheckboxGroupProps } from "./types";

	let {
		legend,
		options,
		selected = $bindable(),
	}: CheckboxGroupProps = $props();
</script>

<fieldset class="checkbox-group">
	<legend class="sr-only">{legend}</legend>
	{#each options as option (option.id)}
		<label class="checkbox-group__option">
			<input
				type="checkbox"
				class="checkbox-group__input"
				value={option.id}
				bind:group={selected}
			/>
			<span class="checkbox-group__label">{option.label}</span>
		</label>
	{/each}
</fieldset>

<style lang="scss">
	@use "./CheckboxGroup.scss";
</style>
