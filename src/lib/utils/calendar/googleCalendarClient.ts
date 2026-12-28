import { addDays, parseISO } from "date-fns";
import {
	readGoogleCalendarEvent,
	type GoogleCalendarEvent,
} from "./googleCalendarEvents";
import type {
	CalendarEvent,
	CalendarPeriod,
	CalendarSnapshot,
	CalendarSource,
} from "./types";

const API_ROOT = "https://www.googleapis.com/calendar/v3";
const REQUEST_TIMEOUT_MS = 15_000;
const MAX_PAGES = 20;

class GoogleAccessError extends Error {}

async function fetchAllPages<Item>(
	path: string,
	parameters: Record<string, string>,
	accessToken: string,
): Promise<Item[]> {
	const items: Item[] = [];
	const url = new URL(API_ROOT + path);
	for (const [name, value] of Object.entries(parameters))
		url.searchParams.set(name, value);

	for (let page = 0; page < MAX_PAGES; page++) {
		const response = await fetch(url, {
			headers: { Authorization: `Bearer ${accessToken}` },
			signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
		});
		if (response.status === 401)
			throw new GoogleAccessError("Google access ended.");
		if (!response.ok) {
			const problem = await response.text();
			// Google was connected without permission to read calendars.
			if (response.status === 403 && /insufficient/i.test(problem))
				throw new GoogleAccessError("Google access is missing.");
			throw new Error(`Google Calendar answered ${response.status}.`);
		}
		const body: { items?: Item[]; nextPageToken?: string } =
			await response.json();
		items.push(...(body.items ?? []));
		if (!body.nextPageToken) return items;
		url.searchParams.set("pageToken", body.nextPageToken);
	}
	return items;
}

async function fetchCalendars(accessToken: string): Promise<CalendarSource[]> {
	const entries = await fetchAllPages<{
		id: string;
		summary?: string;
		summaryOverride?: string;
	}>("/users/me/calendarList", { showHidden: "true" }, accessToken);
	return entries.map((entry) => ({
		id: entry.id,
		name: entry.summaryOverride ?? entry.summary ?? entry.id,
	}));
}

async function fetchCalendarEvents(
	calendar: CalendarSource,
	period: CalendarPeriod,
	accessToken: string,
): Promise<CalendarEvent[]> {
	const events = await fetchAllPages<GoogleCalendarEvent>(
		`/calendars/${encodeURIComponent(calendar.id)}/events`,
		{
			// Each date of a repeating event, rather than only its first.
			singleEvents: "true",
			orderBy: "startTime",
			maxResults: "2500",
			timeMin: parseISO(period.firstDay).toISOString(),
			timeMax: addDays(parseISO(period.lastDay), 1).toISOString(),
		},
		accessToken,
	);
	return events.flatMap(
		(event) => readGoogleCalendarEvent(event, calendar) ?? [],
	);
}

/** Everything the calendar shows for a period. It never rejects. */
export async function loadGoogleCalendar(
	accessToken: string,
	period: CalendarPeriod,
	hiddenCalendarIds: readonly string[],
): Promise<CalendarSnapshot> {
	try {
		const calendars = await fetchCalendars(accessToken);
		const shown = calendars.filter(
			(calendar) => !hiddenCalendarIds.includes(calendar.id),
		);
		const results = await Promise.allSettled(
			shown.map((calendar) =>
				fetchCalendarEvents(calendar, period, accessToken),
			),
		);
		const events: CalendarEvent[] = [];
		const failedCalendarNames: string[] = [];
		results.forEach((result, index) => {
			if (result.status === "fulfilled") events.push(...result.value);
			else if (result.reason instanceof GoogleAccessError) throw result.reason;
			else failedCalendarNames.push(shown[index]?.name ?? "A calendar");
		});
		return { status: "ready", calendars, events, failedCalendarNames };
	} catch (error) {
		return {
			status: error instanceof GoogleAccessError ? "expired" : "unavailable",
		};
	}
}
