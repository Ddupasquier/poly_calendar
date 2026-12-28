<script lang="ts">
	import { format, isValid, parseISO } from "date-fns";
	import { tick } from "svelte";
	import ActionButton from "$lib/components/common/buttons/ActionButton/ActionButton.svelte";
	import TextField from "$lib/components/common/forms/TextField/TextField.svelte";
	import { notify } from "$lib/state/toasts.svelte";
	import { saveProfileField } from "$lib/utils/profile/profileRecords";
	import type { ProfileFieldEditorProps } from "./types";

	let { field, value, userId }: ProfileFieldEditorProps = $props();

	// The value on screen; it follows the saved one and moves on after a save.
	let savedValue = $derived(value);
	let draft = $state("");
	let editing = $state(false);
	let saving = $state(false);
	let failure = $state<string | null>(null);
	let row: HTMLElement | undefined = $state();

	const displayValue = $derived.by(() => {
		if (field.type !== "date" || !savedValue) return savedValue;
		const date = parseISO(savedValue);
		return isValid(date) ? format(date, "MMMM d, yyyy") : savedValue;
	});

	function startEditing() {
		draft = savedValue;
		failure = null;
		editing = true;
	}

	async function stopEditing() {
		editing = false;
		await tick();
		row?.querySelector("button")?.focus();
	}

	async function save(event: SubmitEvent) {
		event.preventDefault();
		if (saving) return;
		saving = true;
		failure = null;
		const outcome = await saveProfileField(userId, field.column, draft);
		saving = false;
		if (!outcome.ok) {
			failure = outcome.message;
			return;
		}
		savedValue = draft.trim();
		notify(`${field.label} saved.`);
		await stopEditing();
	}
</script>

<div class="profile-field" bind:this={row}>
	{#if editing}
		<form class="profile-field__form" onsubmit={save}>
			<TextField
				id="profile-{field.column}"
				label={field.label}
				type={field.type}
				maxlength={field.maxLength}
				autocomplete={field.autocomplete}
				hint={field.hint}
				error={failure}
				focusOnMount
				bind:value={draft}
			/>
			<div class="profile-field__actions">
				<ActionButton
					type="submit"
					variant="primary"
					size="small"
					busy={saving}
				>
					Save
				</ActionButton>
				<ActionButton size="small" disabled={saving} onclick={stopEditing}>
					Cancel
				</ActionButton>
			</div>
		</form>
	{:else}
		<div class="profile-field__copy">
			<span class="profile-field__label">{field.label}</span>
			<span class={{ "profile-field__missing": !displayValue }}>
				{displayValue || "Not set"}
			</span>
		</div>
		<ActionButton variant="ghost" size="small" onclick={startEditing}>
			Edit<span class="sr-only"> {field.label.toLowerCase()}</span>
		</ActionButton>
	{/if}
</div>

<style lang="scss">
	@use "./ProfileFieldEditor.scss";
</style>
