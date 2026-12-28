<script lang="ts">
	import { invalidate } from "$app/navigation";
	import AgendaView from "$lib/components/calendar/AgendaView/AgendaView.svelte";
	import CalendarPickerDialog from "$lib/components/calendar/CalendarPickerDialog/CalendarPickerDialog.svelte";
	import CalendarToolbar from "$lib/components/calendar/CalendarToolbar/CalendarToolbar.svelte";
	import EventDetailsDialog from "$lib/components/calendar/EventDetailsDialog/EventDetailsDialog.svelte";
	import GoogleConnectionPrompt from "$lib/components/calendar/GoogleConnectionPrompt/GoogleConnectionPrompt.svelte";
	import MonthView from "$lib/components/calendar/MonthView/MonthView.svelte";
	import WeekView from "$lib/components/calendar/WeekView/WeekView.svelte";
	import ActionButton from "$lib/components/common/buttons/ActionButton/ActionButton.svelte";
	import StatusMessage from "$lib/components/common/feedback/StatusMessage/StatusMessage.svelte";
	import SelectField from "$lib/components/common/forms/SelectField/SelectField.svelte";
	import PageHeader from "$lib/components/common/view/PageHeader/PageHeader.svelte";
	import { readHiddenCalendarIds } from "$lib/utils/calendar/calendarAccess";
	import {
		EVENT_TYPE_LABELS,
		VIEW_LABELS,
	} from "$lib/utils/calendar/calendarLabels";
	import {
		CALENDAR_VIEWS,
		describeCalendarPeriod,
		listCalendarDays,
		stepCalendarDay,
	} from "$lib/utils/calendar/calendarPeriods";
	import type {
		CalendarDay,
		CalendarEvent,
		CalendarSnapshot,
		CalendarView,
	} from "$lib/utils/calendar/types";
	import { saveDevicePreference } from "$lib/utils/storage/devicePreferences";
	import type { PageProps } from "./$types";

	const EVENT_TYPE_OPTIONS = [
		{ value: "all", label: "Everything" },
		...Object.entries(EVENT_TYPE_LABELS).map(([value, label]) => ({
			value,
			label,
		})),
	];

	let { data }: PageProps = $props();

	let snapshot = $state.raw<CalendarSnapshot | null>(null);
	let loading = $state(true);
	let eventType = $state("all");
	let openEvent = $state.raw<CalendarEvent | null>(null);
	let detailsOpen = $state(false);
	let pickerOpen = $state(false);
	let hiddenIds = $state.raw(readHiddenCalendarIds());

	// Moving again before Google answers drops the earlier answer.
	$effect(() => {
		let superseded = false;
		loading = true;
		void data.snapshot.then((loaded) => {
			if (superseded) return;
			snapshot = loaded;
			loading = false;
		});
		return () => {
			superseded = true;
		};
	});

	$effect(() => saveDevicePreference("calendar-view", data.view));

	const days = $derived(listCalendarDays(data.period));
	const events = $derived(
		snapshot?.status === "ready"
			? snapshot.events.filter(
					(event) => eventType === "all" || event.type === eventType,
				)
			: [],
	);
	const calendars = $derived(
		snapshot?.status === "ready" ? snapshot.calendars : [],
	);
	const needsGoogle = $derived(
		snapshot?.status === "disconnected" || snapshot?.status === "expired",
	);

	function getHref(view: CalendarView, day: CalendarDay): string {
		const dayQuery = day === data.today ? "" : `&day=${day}`;
		return `/calendar?view=${view}${dayQuery}`;
	}

	function showDetails(event: CalendarEvent) {
		openEvent = event;
		detailsOpen = true;
	}

	function saveHiddenCalendars(ids: string[]) {
		hiddenIds = ids;
		saveDevicePreference("hidden-calendars", ids);
		void invalidate("calendar:events");
	}
</script>

<PageHeader title="Calendar">
	{#snippet actions()}
		{#if calendars.length}
			<SelectField
				id="event-type"
				label="Show"
				options={EVENT_TYPE_OPTIONS}
				bind:value={eventType}
			/>
			<ActionButton onclick={() => (pickerOpen = true)}>
				Choose calendars
			</ActionButton>
		{/if}
	{/snippet}
</PageHeader>

{#if snapshot && needsGoogle}
	<GoogleConnectionPrompt
		user={data.user}
		expired={snapshot.status === "expired"}
		onconnected={() => invalidate("calendar:events")}
	/>
{:else if snapshot?.status === "unavailable"}
	<StatusMessage tone="danger" title="Your events didn’t load">
		Check your connection, then try again.
		{#snippet actions()}
			<ActionButton
				busy={loading}
				onclick={() => invalidate("calendar:events")}
			>
				Try again
			</ActionButton>
		{/snippet}
	</StatusMessage>
{:else if snapshot?.status === "ready" && snapshot.failedCalendarNames.length}
	<StatusMessage tone="warning" title="Some calendars didn’t load">
		Events are missing from {snapshot.failedCalendarNames.join(", ")}.
		{#snippet actions()}
			<ActionButton
				busy={loading}
				onclick={() => invalidate("calendar:events")}
			>
				Try again
			</ActionButton>
		{/snippet}
	</StatusMessage>
{/if}

{#if !needsGoogle}
	<CalendarToolbar
		view={data.view}
		viewLinks={CALENDAR_VIEWS.map((view) => ({
			id: view,
			label: VIEW_LABELS[view],
			href: getHref(view, data.day),
		}))}
		periodLabel={describeCalendarPeriod(data.view, data.day)}
		earlierHref={getHref(data.view, stepCalendarDay(data.view, data.day, -1))}
		todayHref={getHref(data.view, data.today)}
		laterHref={getHref(data.view, stepCalendarDay(data.view, data.day, 1))}
		{loading}
	/>

	{#if data.view === "month"}
		<MonthView
			{days}
			{events}
			today={data.today}
			monthDay={data.day}
			getDayHref={(day) => getHref("day", day)}
			onopen={showDetails}
		/>
	{:else if data.view === "week"}
		<WeekView {days} {events} today={data.today} onopen={showDetails} />
	{:else if snapshot?.status === "ready" && !loading}
		<AgendaView
			{days}
			{events}
			today={data.today}
			emptyMessage={data.view === "day"
				? "Nothing on this day."
				: "Nothing on in these three months."}
			onopen={showDetails}
		/>
	{/if}
{/if}

<EventDetailsDialog bind:open={detailsOpen} event={openEvent} />
<CalendarPickerDialog
	bind:open={pickerOpen}
	{calendars}
	{hiddenIds}
	onsave={saveHiddenCalendars}
/>
