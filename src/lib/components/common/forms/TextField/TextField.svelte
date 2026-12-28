<script lang="ts">
	import type { TextFieldProps } from "./types";

	let {
		id,
		label,
		value = $bindable(),
		type = "text",
		hint,
		error = null,
		focusOnMount = false,
		...attributes
	}: TextFieldProps = $props();

	let passwordVisible = $state(false);
	const describedBy = $derived(
		[hint ? `${id}-hint` : "", error ? `${id}-error` : ""]
			.filter(Boolean)
			.join(" ") || undefined,
	);

	function focusWhenAsked(input: HTMLInputElement) {
		if (focusOnMount) input.focus();
	}
</script>

<div class="text-field">
	<label class="text-field__label" for={id}>{label}</label>
	<div class="text-field__control">
		<input
			{...attributes}
			{id}
			class="text-field__input"
			type={type === "password" && passwordVisible ? "text" : type}
			bind:value
			aria-describedby={describedBy}
			aria-invalid={error ? true : undefined}
			{@attach focusWhenAsked}
		/>
		{#if type === "password"}
			<button
				type="button"
				class="text-field__visibility"
				aria-label="{passwordVisible ? 'Hide' : 'Show'} {label.toLowerCase()}"
				onclick={() => (passwordVisible = !passwordVisible)}
			>
				{passwordVisible ? "Hide" : "Show"}
			</button>
		{/if}
	</div>
	{#if hint}<p id="{id}-hint" class="text-field__hint">{hint}</p>{/if}
	{#if error}
		<p id="{id}-error" class="text-field__error" role="alert">{error}</p>
	{/if}
</div>

<style lang="scss">
	@use "./TextField.scss";
</style>
