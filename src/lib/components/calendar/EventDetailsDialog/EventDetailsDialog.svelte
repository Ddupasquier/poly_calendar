<script lang="ts">
	import Dialog from "$lib/components/common/dialogs/Dialog/Dialog.svelte";
	import { RESPONSE_LABELS } from "$lib/utils/calendar/calendarLabels";
	import { describeEventDates } from "$lib/utils/calendar/calendarPeriods";
	import type { EventDetailsDialogProps } from "./types";

	let { open = $bindable(), event }: EventDetailsDialogProps = $props();
</script>

<Dialog
	bind:open
	title={event?.title ?? "Event"}
	description={event ? describeEventDates(event) : undefined}
>
	{#if event}
		<dl class="event-details">
			{#if event.location}
				<dt>Where</dt>
				<dd>{event.location}</dd>
			{/if}
			<dt>Calendar</dt>
			<dd>{event.calendarName}</dd>
			{#if event.ownResponse}
				<dt>Your reply</dt>
				<dd>{RESPONSE_LABELS[event.ownResponse]}</dd>
			{/if}
			{#if event.organizer}
				<dt>Organizer</dt>
				<dd>{event.organizer}</dd>
			{/if}
			{#if event.guests.length}
				<dt>Guests</dt>
				<dd>
					<ul class="event-details__guests">
						{#each event.guests as guest, index (index)}
							<li>
								{guest.name}
								<span class="event-details__response">
									{RESPONSE_LABELS[guest.response]}
								</span>
							</li>
						{/each}
					</ul>
				</dd>
			{/if}
			{#if event.description}
				<dt>Notes</dt>
				<dd class="event-details__notes">{event.description}</dd>
			{/if}
		</dl>
		{#if event.link}
			<p class="event-details__link">
				<a href={event.link} target="_blank" rel="noreferrer">
					Open in Google Calendar<span class="sr-only">
						(opens in a new tab)
					</span>
				</a>
			</p>
		{/if}
	{/if}
</Dialog>

<style lang="scss">
	@use "./EventDetailsDialog.scss";
</style>
