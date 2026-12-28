import { redirect } from "@sveltejs/kit";
import { loadCalendarSnapshot } from "$lib/utils/calendar/calendarAccess";
import {
	getCalendarPeriod,
	isCalendarView,
	readCalendarDay,
	toCalendarDay,
} from "$lib/utils/calendar/calendarPeriods";
import { readDevicePreference } from "$lib/utils/storage/devicePreferences";
import type { PageLoad } from "./$types";

export const load: PageLoad = async ({ url, parent, depends }) => {
	depends("calendar:events");
	const { user } = await parent();
	if (!user) redirect(307, "/login");

	const requestedView = url.searchParams.get("view");
	const lastView = readDevicePreference("calendar-view");
	const view = isCalendarView(requestedView)
		? requestedView
		: isCalendarView(lastView)
			? lastView
			: "month";
	const today = toCalendarDay(new Date());
	const day = readCalendarDay(url.searchParams.get("day")) ?? today;
	const period = getCalendarPeriod(view, day);
	return {
		user,
		view,
		day,
		today,
		period,
		// Not awaited: the days show at once and the events follow.
		snapshot: loadCalendarSnapshot(user.id, period),
	};
};
