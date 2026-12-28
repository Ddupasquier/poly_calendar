<script lang="ts">
	import { format, parseISO } from "date-fns";
	import EventButton from "$lib/components/calendar/EventButton/EventButton.svelte";
	import ActionButton from "$lib/components/common/buttons/ActionButton/ActionButton.svelte";
	import EmptyState from "$lib/components/common/feedback/EmptyState/EmptyState.svelte";
	import { listEventsOnDay } from "$lib/utils/calendar/calendarPeriods";
	import type { AgendaViewProps } from "./types";

	const DAYS_PER_PAGE = 14;

	// The day view is the agenda of a single day.
	let { days, events, today, onopen, emptyMessage }: AgendaViewProps = $props();

	let shownDays = $state(DAYS_PER_PAGE);
	const daysWithEvents = $derived(
		days
			.map((day) => ({ day, events: listEventsOnDay(events, day) }))
			.filter((entry) => entry.events.length > 0),
	);
</script>

{#if daysWithEvents.length === 0}
	<EmptyState message={emptyMessage} />
{:else}
	<ol class="agenda-view">
		{#each daysWithEvents.slice(0, shownDays) as entry (entry.day)}
			<li class="agenda-view__day">
				<h3 class="agenda-view__date">
					{format(parseISO(entry.day), "EEE, MMM d")}
					{#if entry.day === today}
						<span class="agenda-view__today">Today</span>
					{/if}
				</h3>
				<div class="agenda-view__events">
					{#each entry.events as event (event.id)}
						<EventButton {event} day={entry.day} layout="card" {onopen} />
					{/each}
				</div>
			</li>
		{/each}
	</ol>
	{#if daysWithEvents.length > shownDays}
		<ActionButton onclick={() => (shownDays += DAYS_PER_PAGE)}>
			Load more
		</ActionButton>
	{/if}
{/if}

<style lang="scss">
	@use "./AgendaView.scss";
</style>
