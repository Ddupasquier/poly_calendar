export type CalendarView = "month" | "week" | "day" | "agenda";

/** A calendar day as YYYY-MM-DD, in the viewer's own time zone. */
export type CalendarDay = string;

export type CalendarPeriod = {
	firstDay: CalendarDay;
	lastDay: CalendarDay;
};

export type GuestResponse = "accepted" | "declined" | "tentative" | "waiting";

export type CalendarGuest = {
	name: string;
	response: GuestResponse;
};

export type CalendarEventType =
	| "event"
	| "birthday"
	| "focus-time"
	| "out-of-office"
	| "working-location"
	| "from-gmail";

export type CalendarEventColor =
	| "lavender"
	| "sage"
	| "grape"
	| "flamingo"
	| "banana"
	| "tangerine"
	| "peacock"
	| "graphite"
	| "blueberry"
	| "basil"
	| "tomato"
	| "default";

export type CalendarEvent = {
	/** Unique across calendars: the same meeting can be on two of them. */
	id: string;
	title: string;
	description: string;
	location: string;
	calendarName: string;
	organizer: string;
	type: CalendarEventType;
	color: CalendarEventColor;
	isAllDay: boolean;
	startsAt: Date;
	endsAt: Date;
	firstDay: CalendarDay;
	/** The last day the event touches, counted in. */
	lastDay: CalendarDay;
	guests: CalendarGuest[];
	ownResponse: GuestResponse | null;
	link: string | null;
};

export type CalendarSource = {
	id: string;
	name: string;
};

export type CalendarSnapshot =
	| {
			status: "ready";
			calendars: CalendarSource[];
			events: CalendarEvent[];
			/** Calendars Google would not return; the others still show. */
			failedCalendarNames: string[];
	  }
	| { status: "disconnected" | "expired" | "unavailable" };
