import { describe, expect, it } from "vitest";
import {
	readGoogleCalendarEvent,
	readPlainText,
} from "$lib/utils/calendar/googleCalendarEvents";

const HOME = { id: "home", name: "Home" };
const HOUR = {
	start: { dateTime: "2026-12-28T10:00:00" },
	end: { dateTime: "2026-12-28T11:00:00" },
};

describe("reading Google events", () => {
	it("keeps an all-day event on its own local day", () => {
		expect(
			readGoogleCalendarEvent(
				{
					id: "1",
					start: { date: "2026-12-28" },
					end: { date: "2026-12-29" },
				},
				HOME,
			),
		).toMatchObject({
			isAllDay: true,
			firstDay: "2026-12-28",
			lastDay: "2026-12-28",
		});
	});

	it("ends a party that stops at midnight on the day it started", () => {
		expect(
			readGoogleCalendarEvent(
				{
					id: "1",
					start: { dateTime: "2026-12-28T20:00:00" },
					end: { dateTime: "2026-12-29T00:00:00" },
				},
				HOME,
			),
		).toMatchObject({ firstDay: "2026-12-28", lastDay: "2026-12-28" });
	});

	it("keeps an event that has no length", () => {
		expect(
			readGoogleCalendarEvent(
				{
					id: "1",
					start: { dateTime: "2026-12-28T00:00:00" },
					end: { dateTime: "2026-12-28T00:00:00" },
				},
				HOME,
			),
		).toMatchObject({ firstDay: "2026-12-28", lastDay: "2026-12-28" });
	});

	it("tells the same event on two calendars apart", () => {
		const ids = [HOME, { id: "work", name: "Work" }].map(
			(calendar) => readGoogleCalendarEvent({ id: "1", ...HOUR }, calendar)?.id,
		);
		expect(new Set(ids).size).toBe(2);
	});

	it("skips cancelled events and events without usable times", () => {
		expect(
			readGoogleCalendarEvent({ id: "1", status: "cancelled", ...HOUR }, HOME),
		).toBeNull();
		expect(readGoogleCalendarEvent({ id: "1" }, HOME)).toBeNull();
		expect(
			readGoogleCalendarEvent(
				{ id: "1", start: { dateTime: "soon" }, end: { dateTime: "later" } },
				HOME,
			),
		).toBeNull();
	});

	it("reads the viewer's own reply", () => {
		expect(
			readGoogleCalendarEvent(
				{
					id: "1",
					...HOUR,
					attendees: [
						{ email: "a@example.com", responseStatus: "accepted" },
						{
							email: "me@example.com",
							self: true,
							responseStatus: "needsAction",
						},
					],
				},
				HOME,
			),
		).toMatchObject({
			ownResponse: "waiting",
			guests: [
				{ name: "a@example.com", response: "accepted" },
				{ name: "me@example.com", response: "waiting" },
			],
		});
	});

	it("only links to secure addresses", () => {
		const link = (htmlLink: string) =>
			readGoogleCalendarEvent({ id: "1", ...HOUR, htmlLink }, HOME)?.link;
		expect(link("https://calendar.google.com/event")).toBe(
			"https://calendar.google.com/event",
		);
		expect(link("javascript:alert(1)")).toBeNull();
	});
});

describe("plain text", () => {
	it("turns Google's HTML into lines", () => {
		expect(
			readPlainText("<p>Bring <b>snacks</b> &amp; water</p>Gate 4<br>Row 2"),
		).toBe("Bring snacks & water\nGate 4\nRow 2");
	});

	it("keeps comparisons and decodes each entity once", () => {
		expect(readPlainText("2 < 3 and &amp;lt;b&amp;gt;")).toBe(
			"2 < 3 and &lt;b&gt;",
		);
	});
});
