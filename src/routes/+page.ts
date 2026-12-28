import { redirect } from "@sveltejs/kit";
import type { PageLoad } from "./$types";

/** The calendar is the app's home. */
export const load: PageLoad = async ({ parent }) => {
	const { user } = await parent();
	redirect(307, user ? "/calendar" : "/login");
};
