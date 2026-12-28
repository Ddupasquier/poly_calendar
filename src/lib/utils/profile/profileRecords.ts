import type { User } from "@supabase/supabase-js";
import { supabase } from "$lib/supabase/client";
import type { Tables, TablesUpdate } from "$lib/types/database.types";
import {
	profileSaveFailureMessage,
	type EditableProfileColumn,
} from "./profileFields";

export type UserProfile = Tables<"users">;
export type UserSettings = Tables<"settings">;

export type SettingColumn =
	| "album_privacy_enabled"
	| "calendar_privacy_enabled"
	| "profile_visibility_public"
	| "email_notifications_enabled"
	| "push_notifications_enabled"
	| "theme_dark_mode_enabled"
	| "google_calendar_integration";

/**
 * The person's profile, created on first use. The database only adds one when
 * an email is confirmed, which never happens for someone who starts with Google.
 */
export async function loadProfile(user: User): Promise<UserProfile | null> {
	const { data, error } = await supabase
		.from("users")
		.select("*")
		.eq("user_uuid", user.id)
		.maybeSingle();
	if (error) throw error;
	if (data || !user.email) return data;

	const created = await supabase
		.from("users")
		.insert({ user_uuid: user.id, email: user.email })
		.select("*")
		.single();
	if (created.error) throw created.error;
	return created.data;
}

/** Settings are added by the database together with the profile. */
export async function loadSettings(
	userId: string,
): Promise<UserSettings | null> {
	const { data, error } = await supabase
		.from("settings")
		.select("*")
		.eq("user_uuid", userId)
		.maybeSingle();
	if (error) throw error;
	return data;
}

export async function saveProfileField(
	userId: string,
	column: EditableProfileColumn,
	value: string,
): Promise<{ ok: true } | { ok: false; message: string }> {
	const change: TablesUpdate<"users"> = {
		[column]: value.trim() || null,
		updated_at: new Date().toISOString(),
	};
	const { error } = await supabase
		.from("users")
		.update(change)
		.eq("user_uuid", userId)
		.select("user_uuid")
		.single();
	return error
		? { ok: false, message: profileSaveFailureMessage(column, error.code) }
		: { ok: true };
}

/** Whether the setting was saved. */
export async function saveSetting(
	userId: string,
	column: SettingColumn,
	value: boolean,
): Promise<boolean> {
	const change: TablesUpdate<"settings"> = { [column]: value };
	const { error } = await supabase
		.from("settings")
		.update(change)
		.eq("user_uuid", userId)
		.select("user_uuid")
		.single();
	return !error;
}
