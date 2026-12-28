import type { CalendarEventType, CalendarView, GuestResponse } from "./types";

export const VIEW_LABELS: Record<CalendarView, string> = {
	month: "Month",
	week: "Week",
	day: "Day",
	agenda: "Agenda",
};

export const EVENT_TYPE_LABELS: Record<CalendarEventType, string> = {
	event: "Events",
	birthday: "Birthdays",
	"focus-time": "Focus time",
	"out-of-office": "Out of office",
	"working-location": "Working location",
	"from-gmail": "From Gmail",
};

export const RESPONSE_LABELS: Record<GuestResponse, string> = {
	accepted: "Going",
	declined: "Not going",
	tentative: "Maybe",
	waiting: "No reply yet",
};
