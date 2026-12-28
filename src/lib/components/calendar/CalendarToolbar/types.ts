import type { TabLink } from "$lib/components/common/navigation/TabNavigation/types";
import type { CalendarView } from "$lib/utils/calendar/types";

export type CalendarToolbarProps = {
	view: CalendarView;
	viewLinks: readonly TabLink[];
	periodLabel: string;
	earlierHref: string;
	todayHref: string;
	laterHref: string;
	loading: boolean;
};
