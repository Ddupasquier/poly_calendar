export const SITE_NAME = "The Poly Calendar";
export const SITE_DESCRIPTION =
	"See every Google calendar you share in one place, by day, week, month or agenda.";

/** Browser tab title: the page first, the app name last. */
export function pageTitle(page: string): string {
	return `${page} · ${SITE_NAME}`;
}

export const SITE_CREDIT = "Made by ModernCraft LLC, Oregon.";
