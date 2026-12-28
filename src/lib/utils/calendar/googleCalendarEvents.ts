import { isValid, parseISO, subDays, subMilliseconds } from "date-fns";
import { toCalendarDay } from "./calendarPeriods";
import type {
	CalendarEvent,
	CalendarEventColor,
	CalendarEventType,
	CalendarSource,
	GuestResponse,
} from "./types";

/** The parts of Google's event resource the app reads. */
export type GoogleCalendarEvent = {
	id: string;
	status?: string;
	summary?: string;
	description?: string;
	location?: string;
	colorId?: string;
	eventType?: string;
	htmlLink?: string;
	organizer?: { email?: string; displayName?: string };
	start?: { date?: string; dateTime?: string };
	end?: { date?: string; dateTime?: string };
	attendees?: {
		email?: string;
		displayName?: string;
		self?: boolean;
		responseStatus?: string;
	}[];
};

const COLORS_BY_GOOGLE_ID: Record<string, CalendarEventColor> = {
	"1": "lavender",
	"2": "sage",
	"3": "grape",
	"4": "flamingo",
	"5": "banana",
	"6": "tangerine",
	"7": "peacock",
	"8": "graphite",
	"9": "blueberry",
	"10": "basil",
	"11": "tomato",
};

const TYPES_BY_GOOGLE_NAME: Record<string, CalendarEventType> = {
	birthday: "birthday",
	focusTime: "focus-time",
	outOfOffice: "out-of-office",
	workingLocation: "working-location",
	fromGmail: "from-gmail",
};

function readResponse(status: string | undefined): GuestResponse {
	return status === "accepted" ||
		status === "declined" ||
		status === "tentative"
		? status
		: "waiting";
}

const HTML_ENTITIES: Record<string, string> = {
	amp: "&",
	lt: "<",
	gt: ">",
	quot: '"',
	"#39": "'",
	nbsp: " ",
};

/** Google descriptions can hold HTML; the app shows them as plain text. */
export function readPlainText(html: string): string {
	return html
		.replace(/<br\s*\/?>|<\/(?:p|div|li|ul|ol)>/gi, "\n")
		.replace(/<\/?[a-z][^>]*>/gi, "")
		.replace(
			/&(amp|lt|gt|quot|#39|nbsp);/g,
			(match, name: string) => HTML_ENTITIES[name] ?? match,
		)
		.replace(/\n{3,}/g, "\n\n")
		.trim();
}

type EventTimes = Pick<
	CalendarEvent,
	"isAllDay" | "startsAt" | "endsAt" | "firstDay" | "lastDay"
>;

function readEventTimes(event: GoogleCalendarEvent): EventTimes | null {
	const isAllDay = Boolean(event.start?.date);
	const startText = event.start?.date ?? event.start?.dateTime;
	const endText = event.end?.date ?? event.end?.dateTime;
	if (!startText || !endText) return null;
	// parseISO reads a bare date as local midnight; new Date() would read it as
	// UTC and move all-day events to the day before in the Americas.
	const startsAt = parseISO(startText);
	const endsAt = parseISO(endText);
	if (!isValid(startsAt) || !isValid(endsAt)) return null;

	// Google's end is the first moment after the event.
	const firstDay = toCalendarDay(startsAt);
	const lastDay = toCalendarDay(
		isAllDay ? subDays(endsAt, 1) : subMilliseconds(endsAt, 1),
	);
	return {
		isAllDay,
		startsAt,
		endsAt,
		firstDay,
		lastDay: lastDay < firstDay ? firstDay : lastDay,
	};
}

/** Google's event in the app's own terms, or null when it cannot be shown. */
export function readGoogleCalendarEvent(
	event: GoogleCalendarEvent,
	calendar: CalendarSource,
): CalendarEvent | null {
	const times = readEventTimes(event);
	if (!times || event.status === "cancelled") return null;
	const attendees = event.attendees ?? [];
	const self = attendees.find((attendee) => attendee.self);
	return {
		id: `${calendar.id}:${event.id}`,
		title: event.summary?.trim() || "Untitled event",
		description: readPlainText(event.description ?? ""),
		location: event.location ?? "",
		calendarName: calendar.name,
		organizer: event.organizer?.displayName ?? event.organizer?.email ?? "",
		type: TYPES_BY_GOOGLE_NAME[event.eventType ?? ""] ?? "event",
		color: COLORS_BY_GOOGLE_ID[event.colorId ?? ""] ?? "default",
		...times,
		guests: attendees.map((attendee) => ({
			name: attendee.displayName ?? attendee.email ?? "Guest",
			response: readResponse(attendee.responseStatus),
		})),
		ownResponse: self ? readResponse(self.responseStatus) : null,
		link: event.htmlLink?.startsWith("https://") ? event.htmlLink : null,
	};
}
