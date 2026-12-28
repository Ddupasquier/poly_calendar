import { redirect } from "@sveltejs/kit";
import { PUBLIC_PATHS } from "$lib/config/navigation";
import { getSignedInUser } from "$lib/utils/auth/authentication";
import type { LayoutLoad } from "./$types";

// The sign-in session lives in the browser, so every page renders there.
export const ssr = false;

export const load: LayoutLoad = async ({ url }) => {
	const user = await getSignedInUser();
	if (!user && !PUBLIC_PATHS.includes(url.pathname)) redirect(307, "/login");
	return { user };
};
