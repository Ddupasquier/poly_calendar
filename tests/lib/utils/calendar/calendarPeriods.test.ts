import { describe, expect, it } from "vitest";
import {
	describeCalendarPeriod,
	describeEventTime,
	getCalendarPeriod,
	listCalendarDays,
	listEventsOnDay,
	readCalendarDay,
	stepCalendarDay,
} from "$lib/utils/calendar/calendarPeriods";
import { readGoogleCalendarEvent } from "$lib/utils/calendar/googleCalendarEvents";
import type { CalendarEvent } from "$lib/utils/calendar/types";

function event(id: string, start: string, end: string): CalendarEvent {
	const times = (value: string) =>
		value.includes("T") ? { dateTime: value } : { date: value };
	const read = readGoogleCalendarEvent(
		{ id, summary: id, start: times(start), end: times(end) },
		{ id: "home", name: "Home" },
	);
	if (!read) throw new Error("The test event could not be read.");
	return read;
}

describe("calendar periods", () => {
	it("covers whole weeks around a month", () => {
		expect(getCalendarPeriod("month", "2026-12-15")).toEqual({
			firstDay: "2026-11-29",
			lastDay: "2027-01-02",
		});
		// February 2026 fills exactly four weeks.
		expect(
			listCalendarDays(getCalendarPeriod("month", "2026-02-10")),
		).toHaveLength(28);
	});

	it("keeps every day through a clock change", () => {
		const days = listCalendarDays(getCalendarPeriod("month", "2026-03-10"));
		expect(new Set(days).size).toBe(days.length);
		expect(days.length % 7).toBe(0);
	});

	it("steps across months without skipping a short one", () => {
		expect(stepCalendarDay("month", "2026-01-31", 1)).toBe("2026-02-01");
		expect(stepCalendarDay("month", "2026-01-31", -1)).toBe("2025-12-01");
		expect(stepCalendarDay("week", "2026-12-28", 1)).toBe("2027-01-04");
		expect(stepCalendarDay("day", "2026-12-31", 1)).toBe("2027-01-01");
	});

	it("names both years when a period crosses one", () => {
		expect(describeCalendarPeriod("week", "2026-12-28")).toBe(
			"Dec 27, 2026 – Jan 2, 2027",
		);
	});

	it.each([null, "", "today", "2026-13-01", "2026-02-30", "2026-1-1"])(
		"refuses %j as a day",
		(value) => expect(readCalendarDay(value)).toBeNull(),
	);
});

describe("events on a day", () => {
	it("lists all-day events first, then by start time", () => {
		const events = [
			event("late", "2026-12-28T18:00:00", "2026-12-28T19:00:00"),
			event("early", "2026-12-28T08:00:00", "2026-12-28T09:00:00"),
			event("trip", "2026-12-28", "2026-12-29"),
			event("other day", "2026-12-29T08:00:00", "2026-12-29T09:00:00"),
		];
		expect(listEventsOnDay(events, "2026-12-28").map(({ id }) => id)).toEqual([
			"home:trip",
			"home:early",
			"home:late",
		]);
	});

	it("shows an event that began before the period", () => {
		const trip = event("trip", "2026-11-20", "2026-12-03");
		expect(listEventsOnDay([trip], "2026-12-02")).toEqual([trip]);
		expect(listEventsOnDay([trip], "2026-12-03")).toEqual([]);
	});

	it("says where a day falls in a longer event", () => {
		const trip = event("trip", "2026-12-28T18:00:00", "2026-12-30T09:00:00");
		expect(describeEventTime(trip, "2026-12-28")).toBe(
			"From 6:00 PM, day 1 of 3",
		);
		expect(describeEventTime(trip, "2026-12-29")).toBe("All day, day 2 of 3");
		expect(describeEventTime(trip, "2026-12-30")).toBe(
			"Until 9:00 AM, day 3 of 3",
		);
	});
});
