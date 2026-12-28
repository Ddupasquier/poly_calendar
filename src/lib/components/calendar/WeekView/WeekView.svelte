<script lang="ts">
	import { format, parseISO } from "date-fns";
	import EventButton from "$lib/components/calendar/EventButton/EventButton.svelte";
	import type { CalendarViewProps } from "$lib/components/calendar/types";
	import { listEventsOnDay } from "$lib/utils/calendar/calendarPeriods";

	let { days, events, today, onopen }: CalendarViewProps = $props();
</script>

<ol class="week-view" aria-label="Days of the week">
	{#each days as day (day)}
		{const dayEvents = $derived(listEventsOnDay(events, day))}
		<li
			class={["week-view__day", day === today && "week-view__day--today"]}
			aria-current={day === today ? "date" : undefined}
		>
			<h3 class="week-view__date">{format(parseISO(day), "EEE, MMM d")}</h3>
			{#each dayEvents as event (event.id)}
				<EventButton {event} {day} layout="card" {onopen} />
			{:else}
				<p class="week-view__empty">Nothing on</p>
			{/each}
		</li>
	{/each}
</ol>

<style lang="scss">
	@use "./WeekView.scss";
</style>
