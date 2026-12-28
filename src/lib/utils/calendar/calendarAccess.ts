import type { User } from "@supabase/supabase-js";
import { supabase } from "$lib/supabase/client";
import {
	continueWithGoogle,
	type AuthOutcome,
} from "$lib/utils/auth/authentication";
import {
	loadProfile,
	loadSettings,
	saveSetting,
} from "$lib/utils/profile/profileRecords";
import { readDevicePreference } from "$lib/utils/storage/devicePreferences";
import { loadGoogleCalendar } from "./googleCalendarClient";
import type { CalendarPeriod, CalendarSnapshot } from "./types";

export function readHiddenCalendarIds(): string[] {
	const stored = readDevicePreference("hidden-calendars");
	return Array.isArray(stored)
		? stored.filter((id): id is string => typeof id === "string")
		: [];
}

/**
 * Google's access token for this sign-in. Supabase hands it over once, when
 * Google sends the person back, and it stops working after about an hour.
 */
export async function getGoogleAccessToken(): Promise<string | null> {
	const { data } = await supabase.auth.getSession();
	return data.session?.provider_token ?? null;
}

export async function loadCalendarSnapshot(
	userId: string,
	period: CalendarPeriod,
): Promise<CalendarSnapshot> {
	try {
		const [settings, accessToken] = await Promise.all([
			loadSettings(userId),
			getGoogleAccessToken(),
		]);
		if (!settings?.google_calendar_integration)
			return { status: "disconnected" };
		if (!accessToken) return { status: "expired" };
		return await loadGoogleCalendar(
			accessToken,
			period,
			readHiddenCalendarIds(),
		);
	} catch {
		return { status: "unavailable" };
	}
}

/**
 * Turns Google Calendar on. Without a working access token this leaves for
 * Google, so a successful outcome only returns when the calendar can be read.
 */
export async function connectGoogleCalendar(user: User): Promise<AuthOutcome> {
	try {
		// Someone who started with Google may not have a profile yet.
		await loadProfile(user);
		if (await saveSetting(user.id, "google_calendar_integration", true))
			return (await getGoogleAccessToken())
				? { ok: true }
				: await continueWithGoogle();
	} catch {
		// Reported below.
	}
	return {
		ok: false,
		message:
			"Google Calendar wasn’t turned on. Check your connection and try again.",
	};
}
