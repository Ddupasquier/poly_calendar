import {
	addDays,
	addMonths,
	differenceInCalendarDays,
	eachDayOfInterval,
	endOfMonth,
	endOfWeek,
	format,
	isValid,
	parseISO,
	startOfMonth,
	startOfWeek,
	subDays,
} from "date-fns";
import type {
	CalendarDay,
	CalendarEvent,
	CalendarPeriod,
	CalendarView,
} from "./types";

export const CALENDAR_VIEWS: readonly CalendarView[] = [
	"month",
	"week",
	"day",
	"agenda",
];

const AGENDA_MONTHS = 3;

export function isCalendarView(value: unknown): value is CalendarView {
	return CALENDAR_VIEWS.some((view) => view === value);
}

export function toCalendarDay(date: Date): CalendarDay {
	return format(date, "yyyy-MM-dd");
}

/** The day itself when it is a real YYYY-MM-DD date, otherwise null. */
export function readCalendarDay(value: string | null): CalendarDay | null {
	if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
	return isValid(parseISO(value)) ? value : null;
}

/** The days a view shows. A month includes the whole weeks at its edges. */
export function getCalendarPeriod(
	view: CalendarView,
	day: CalendarDay,
): CalendarPeriod {
	const date = parseISO(day);
	const between = (first: Date, last: Date) => ({
		firstDay: toCalendarDay(first),
		lastDay: toCalendarDay(last),
	});
	switch (view) {
		case "month":
			return between(
				startOfWeek(startOfMonth(date)),
				endOfWeek(endOfMonth(date)),
			);
		case "week":
			return between(startOfWeek(date), endOfWeek(date));
		case "day":
			return between(date, date);
		case "agenda":
			return between(date, subDays(addMonths(date, AGENDA_MONTHS), 1));
	}
}

/** The day to open when moving one step earlier (-1) or later (1). */
export function stepCalendarDay(
	view: CalendarView,
	day: CalendarDay,
	direction: -1 | 1,
): CalendarDay {
	const date = parseISO(day);
	switch (view) {
		case "month":
			return toCalendarDay(addMonths(startOfMonth(date), direction));
		case "week":
			return toCalendarDay(addDays(date, 7 * direction));
		case "day":
			return toCalendarDay(addDays(date, direction));
		case "agenda":
			return toCalendarDay(addMonths(date, direction));
	}
}

export function describeCalendarPeriod(
	view: CalendarView,
	day: CalendarDay,
): string {
	const date = parseISO(day);
	if (view === "month") return format(date, "MMMM yyyy");
	if (view === "day") return format(date, "EEEE, MMMM d, yyyy");
	const period = getCalendarPeriod(view, day);
	const first = parseISO(period.firstDay);
	const last = parseISO(period.lastDay);
	const firstFormat =
		first.getFullYear() === last.getFullYear() ? "MMM d" : "MMM d, yyyy";
	return `${format(first, firstFormat)} – ${format(last, "MMM d, yyyy")}`;
}

export function listCalendarDays(period: CalendarPeriod): CalendarDay[] {
	return eachDayOfInterval({
		start: parseISO(period.firstDay),
		end: parseISO(period.lastDay),
	}).map(toCalendarDay);
}

/** What happens on a day: all-day events first, then by the time they start. */
export function listEventsOnDay(
	events: readonly CalendarEvent[],
	day: CalendarDay,
): CalendarEvent[] {
	const startOnDay = (event: CalendarEvent) =>
		event.isAllDay || event.firstDay < day ? 0 : event.startsAt.getTime();
	return events
		.filter((event) => event.firstDay <= day && event.lastDay >= day)
		.sort((a, b) => startOnDay(a) - startOnDay(b));
}

/** The time an event shows on one day, such as "2:00 PM – 3:00 PM". */
export function describeEventTime(
	event: CalendarEvent,
	day: CalendarDay,
): string {
	const dayCount =
		differenceInCalendarDays(
			parseISO(event.lastDay),
			parseISO(event.firstDay),
		) + 1;
	if (dayCount > 1) {
		const dayNumber =
			differenceInCalendarDays(parseISO(day), parseISO(event.firstDay)) + 1;
		const position = `day ${dayNumber} of ${dayCount}`;
		if (!event.isAllDay && day === event.firstDay)
			return `From ${format(event.startsAt, "h:mm a")}, ${position}`;
		if (!event.isAllDay && day === event.lastDay)
			return `Until ${format(event.endsAt, "h:mm a")}, ${position}`;
		return `All day, ${position}`;
	}
	if (event.isAllDay) return "All day";
	const start = format(event.startsAt, "h:mm a");
	const end = format(event.endsAt, "h:mm a");
	return start === end ? start : `${start} – ${end}`;
}

/** When the whole event happens, for its details. */
export function describeEventDates(event: CalendarEvent): string {
	const dayFormat = "EEEE, MMMM d, yyyy";
	const first = format(parseISO(event.firstDay), dayFormat);
	const last = format(parseISO(event.lastDay), dayFormat);
	if (event.isAllDay)
		return first === last ? `${first}, all day` : `${first} – ${last}`;
	if (first === last)
		return `${first}, ${describeEventTime(event, event.firstDay)}`;
	const timeFormat = `${dayFormat}, h:mm a`;
	return `${format(event.startsAt, timeFormat)} – ${format(event.endsAt, timeFormat)}`;
}
