import type { CalendarEvent } from "$lib/utils/calendar/types";

export type EventDetailsDialogProps = {
	open: boolean;
	event: CalendarEvent | null;
};
