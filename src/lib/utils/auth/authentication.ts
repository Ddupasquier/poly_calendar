import type { User } from "@supabase/supabase-js";
import { supabase } from "$lib/supabase/client";
import { authFailureMessage } from "./authMessages";

export type AuthOutcome = { ok: true } | { ok: false; message: string };

const CONNECTION_FAILURE =
	"We couldn’t reach the sign-in service. Check your connection and try again.";

/** Reading calendars is all the app does, so it asks Google for nothing more. */
const GOOGLE_CALENDAR_SCOPE =
	"https://www.googleapis.com/auth/calendar.readonly";

export async function getSignedInUser(): Promise<User | null> {
	const { data } = await supabase.auth.getSession();
	return data.session?.user ?? null;
}

export async function signInWithPassword(
	email: string,
	password: string,
): Promise<AuthOutcome> {
	const { error } = await supabase.auth.signInWithPassword({ email, password });
	return error
		? { ok: false, message: authFailureMessage(error, CONNECTION_FAILURE) }
		: { ok: true };
}

export async function createAccount(
	email: string,
	password: string,
): Promise<AuthOutcome> {
	const { error } = await supabase.auth.signUp({ email, password });
	return error
		? { ok: false, message: authFailureMessage(error, CONNECTION_FAILURE) }
		: { ok: true };
}

/** Leaves for Google; it only returns here when the redirect could not start. */
export async function continueWithGoogle(): Promise<AuthOutcome> {
	const { error } = await supabase.auth.signInWithOAuth({
		provider: "google",
		options: {
			redirectTo: `${window.location.origin}/profile?tab=profile`,
			scopes: GOOGLE_CALENDAR_SCOPE,
		},
	});
	return error
		? { ok: false, message: authFailureMessage(error, CONNECTION_FAILURE) }
		: { ok: true };
}

export async function confirmEmail(tokenHash: string): Promise<AuthOutcome> {
	const { error } = await supabase.auth.verifyOtp({
		token_hash: tokenHash,
		type: "email",
	});
	return error
		? { ok: false, message: authFailureMessage(error, CONNECTION_FAILURE) }
		: { ok: true };
}

/** Signs out on this device even when the service cannot be reached. */
export async function signOut(): Promise<void> {
	const { error } = await supabase.auth.signOut();
	if (error) await supabase.auth.signOut({ scope: "local" });
}
