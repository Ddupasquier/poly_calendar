import { redirect } from "@sveltejs/kit";
import { loadProfile, loadSettings } from "$lib/utils/profile/profileRecords";
import type { PageLoad } from "./$types";

export const load: PageLoad = async ({ parent }) => {
	const { user } = await parent();
	if (!user) redirect(307, "/login");
	try {
		// In this order: creating a missing profile also creates its settings.
		const profile = await loadProfile(user);
		const settings = await loadSettings(user.id);
		return { user, profile, settings };
	} catch {
		return { user, profile: null, settings: null };
	}
};
