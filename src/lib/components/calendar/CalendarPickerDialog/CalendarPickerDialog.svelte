<script lang="ts">
	import ActionButton from "$lib/components/common/buttons/ActionButton/ActionButton.svelte";
	import Dialog from "$lib/components/common/dialogs/Dialog/Dialog.svelte";
	import CheckboxGroup from "$lib/components/common/forms/CheckboxGroup/CheckboxGroup.svelte";
	import type { CalendarPickerDialogProps } from "./types";

	let {
		open = $bindable(),
		calendars,
		hiddenIds,
		onsave,
	}: CalendarPickerDialogProps = $props();

	let selected = $state<string[]>([]);
	const options = $derived(
		calendars.map((calendar) => ({ id: calendar.id, label: calendar.name })),
	);

	// Each opening starts from what is showing, so Cancel leaves no trace.
	$effect(() => {
		if (open)
			selected = calendars
				.map((calendar) => calendar.id)
				.filter((id) => !hiddenIds.includes(id));
	});

	function save() {
		onsave(
			calendars
				.map((calendar) => calendar.id)
				.filter((id) => !selected.includes(id)),
		);
		open = false;
	}
</script>

<Dialog
	bind:open
	title="Choose calendars"
	description="Only ticked calendars show here. Google Calendar itself doesn’t change."
>
	<CheckboxGroup legend="Calendars to show" {options} bind:selected />
	{#snippet footer()}
		<ActionButton onclick={() => (open = false)}>Cancel</ActionButton>
		<ActionButton variant="primary" onclick={save}>Show these</ActionButton>
	{/snippet}
</Dialog>
