<script lang="ts">
	import type { SelectFieldProps } from "./types";

	let { id, label, value = $bindable(), options }: SelectFieldProps = $props();
</script>

<div class="select-field">
	<label class="select-field__label" for={id}>{label}</label>
	<select {id} class="select-field__select" bind:value>
		{#each options as option (option.value)}
			<option value={option.value}>{option.label}</option>
		{/each}
	</select>
</div>

<style lang="scss">
	@use "./SelectField.scss";
</style>
