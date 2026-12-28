import type { CalendarViewProps } from "$lib/components/calendar/types";
import type { CalendarDay } from "$lib/utils/calendar/types";

export type MonthViewProps = CalendarViewProps & {
	/** Any day of the month shown; the other days are its edges. */
	monthDay: CalendarDay;
	getDayHref: (day: CalendarDay) => string;
};
