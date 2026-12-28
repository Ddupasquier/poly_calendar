<script lang="ts">
	import { format, parseISO } from "date-fns";
	import EventButton from "$lib/components/calendar/EventButton/EventButton.svelte";
	import { listEventsOnDay } from "$lib/utils/calendar/calendarPeriods";
	import type { MonthViewProps } from "./types";

	const EVENTS_PER_DAY = 3;

	let { days, events, today, onopen, monthDay, getDayHref }: MonthViewProps =
		$props();

	const month = $derived(monthDay.slice(0, 7));
</script>

<div class="month-view">
	<div class="month-view__weekdays" aria-hidden="true">
		{#each days.slice(0, 7) as day (day)}
			<span>{format(parseISO(day), "EEE")}</span>
		{/each}
	</div>
	<ol
		class="month-view__days"
		aria-label={format(parseISO(monthDay), "MMMM yyyy")}
	>
		{#each days as day (day)}
			{const dayEvents = $derived(listEventsOnDay(events, day))}
			<li
				class={[
					"month-view__day",
					{
						"month-view__day--outside": !day.startsWith(month),
						"month-view__day--today": day === today,
						"month-view__day--empty": dayEvents.length === 0,
					},
				]}
			>
				<a
					class="month-view__date"
					href={getDayHref(day)}
					aria-current={day === today ? "date" : undefined}
				>
					<span aria-hidden="true">
						<span class="month-view__weekday">
							{format(parseISO(day), "EEE")}
						</span>{Number(day.slice(8))}
					</span>
					<span class="sr-only">
						{format(parseISO(day), "EEEE, MMMM d")}, {dayEvents.length === 1
							? "1 event"
							: `${dayEvents.length} events`}
					</span>
				</a>
				{#each dayEvents.slice(0, EVENTS_PER_DAY) as event (event.id)}
					<EventButton {event} {day} layout="line" {onopen} />
				{/each}
				{#if dayEvents.length > EVENTS_PER_DAY}
					<a class="month-view__more" href={getDayHref(day)}>
						+{dayEvents.length - EVENTS_PER_DAY} more<span class="sr-only">
							on {format(parseISO(day), "MMMM d")}
						</span>
					</a>
				{/if}
			</li>
		{/each}
	</ol>
</div>

<style lang="scss">
	@use "./MonthView.scss";
</style>
