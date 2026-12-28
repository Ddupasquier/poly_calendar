import type { CalendarDay, CalendarEvent } from "$lib/utils/calendar/types";

/** What every calendar view needs; each view arranges it differently. */
export type CalendarViewProps = {
	days: readonly CalendarDay[];
	events: readonly CalendarEvent[];
	today: CalendarDay;
	onopen: (event: CalendarEvent) => void;
};
