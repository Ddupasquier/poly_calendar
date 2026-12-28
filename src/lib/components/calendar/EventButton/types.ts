import type { CalendarDay, CalendarEvent } from "$lib/utils/calendar/types";

export type EventButtonProps = {
	event: CalendarEvent;
	/** The day it is listed under, which decides the time it shows. */
	day: CalendarDay;
	/** `line` fits a month cell; `card` adds the place and your reply. */
	layout: "line" | "card";
	onopen: (event: CalendarEvent) => void;
};
