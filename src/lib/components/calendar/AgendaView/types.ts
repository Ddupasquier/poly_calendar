import type { CalendarViewProps } from "$lib/components/calendar/types";

export type AgendaViewProps = CalendarViewProps & {
	emptyMessage: string;
};
