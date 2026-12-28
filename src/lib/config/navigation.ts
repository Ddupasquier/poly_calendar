export const MAIN_NAVIGATION = [
	{ href: "/calendar", label: "Calendar" },
	{ href: "/partners", label: "Partners" },
	{ href: "/albums", label: "Albums" },
	{ href: "/profile", label: "Profile" },
] as const;

/** Pages that open without signing in. Every other page needs an account. */
export const PUBLIC_PATHS: readonly string[] = ["/login", "/confirm-signup"];
