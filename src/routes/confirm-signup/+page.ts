import { confirmEmail } from "$lib/utils/auth/authentication";
import type { PageLoad } from "./$types";

export const load: PageLoad = async ({ url }) => {
	const token = url.searchParams.get("token");
	return {
		outcome: token
			? await confirmEmail(token)
			: {
					ok: false as const,
					message:
						"This link is incomplete. Open the link from your email again.",
				},
	};
};
