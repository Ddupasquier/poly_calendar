<script lang="ts">
	import { RESPONSE_LABELS } from "$lib/utils/calendar/calendarLabels";
	import { describeEventTime } from "$lib/utils/calendar/calendarPeriods";
	import type { EventButtonProps } from "./types";

	let { event, day, layout, onopen }: EventButtonProps = $props();

	const time = $derived(describeEventTime(event, day));
</script>

<button
	type="button"
	class="event-button event-button--{layout}"
	data-response={event.ownResponse}
	style:--event-color="var(--color-event-{event.color})"
	onclick={() => onopen(event)}
>
	{#if layout === "line"}
		<span class="event-button__title">{event.title}</span>
		<span class="sr-only">, {time}</span>
	{:else}
		<span class="event-button__time">{time}</span>
		<span class="event-button__title">{event.title}</span>
		{#if event.location}
			<span class="event-button__detail">{event.location}</span>
		{/if}
		{#if event.ownResponse && event.ownResponse !== "accepted"}
			<span class="event-button__detail">
				{RESPONSE_LABELS[event.ownResponse]}
			</span>
		{/if}
	{/if}
</button>

<style lang="scss">
	@use "./EventButton.scss";
</style>
