import { afterEach, describe, expect, it, vi } from "vitest";
import { loadGoogleCalendar } from "$lib/utils/calendar/googleCalendarClient";

const PERIOD = { firstDay: "2026-12-27", lastDay: "2027-01-02" };
const LUNCH = {
	id: "lunch",
	summary: "Lunch",
	start: { dateTime: "2026-12-28T12:00:00" },
	end: { dateTime: "2026-12-28T13:00:00" },
};

function answerWith(answer: (url: URL) => Response) {
	const requests: URL[] = [];
	vi.stubGlobal("fetch", async (input: URL) => {
		const url = new URL(input);
		requests.push(url);
		return answer(url);
	});
	return requests;
}

const calendars = (...ids: string[]) =>
	Response.json({ items: ids.map((id) => ({ id, summary: id })) });
const isList = (url: URL) => url.pathname.endsWith("/calendarList");

afterEach(() => vi.unstubAllGlobals());

describe("loading Google Calendar", () => {
	it("asks for each date of repeating events across the whole period", async () => {
		const requests = answerWith((url) =>
			isList(url) ? calendars("home") : Response.json({ items: [LUNCH] }),
		);
		const snapshot = await loadGoogleCalendar("token", PERIOD, []);
		expect(snapshot).toMatchObject({
			status: "ready",
			events: [{ title: "Lunch", calendarName: "home" }],
		});
		const query = requests[1]?.searchParams;
		expect(query?.get("singleEvents")).toBe("true");
		expect(query?.get("timeMin")).toBe(new Date(2026, 11, 27).toISOString());
		expect(query?.get("timeMax")).toBe(new Date(2027, 0, 3).toISOString());
	});

	it("follows every page", async () => {
		answerWith((url) => {
			if (isList(url)) return calendars("home");
			return url.searchParams.get("pageToken")
				? Response.json({ items: [{ ...LUNCH, id: "second" }] })
				: Response.json({ items: [LUNCH], nextPageToken: "next" });
		});
		const snapshot = await loadGoogleCalendar("token", PERIOD, []);
		expect(snapshot.status === "ready" && snapshot.events).toHaveLength(2);
	});

	it("does not request hidden calendars but still lists them", async () => {
		const requests = answerWith((url) =>
			isList(url) ? calendars("home", "work") : Response.json({ items: [] }),
		);
		const snapshot = await loadGoogleCalendar("token", PERIOD, ["work"]);
		expect(snapshot.status === "ready" && snapshot.calendars).toHaveLength(2);
		expect(requests).toHaveLength(2);
	});

	it("keeps the other calendars when one fails", async () => {
		answerWith((url) => {
			if (isList(url)) return calendars("home", "work");
			return url.pathname.includes("/work/")
				? new Response("", { status: 500 })
				: Response.json({ items: [LUNCH] });
		});
		expect(await loadGoogleCalendar("token", PERIOD, [])).toMatchObject({
			status: "ready",
			events: [{ title: "Lunch" }],
			failedCalendarNames: ["work"],
		});
	});

	it.each([
		[401, "", "expired"],
		[403, "ACCESS_TOKEN_SCOPE_INSUFFICIENT", "expired"],
		[403, "rateLimitExceeded", "unavailable"],
		[500, "", "unavailable"],
	])("reports a %i %s answer as %s", async (status, body, expected) => {
		answerWith(() => new Response(body, { status }));
		expect(await loadGoogleCalendar("token", PERIOD, [])).toEqual({
			status: expected,
		});
	});
});
