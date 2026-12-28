import type { CalendarSource } from "$lib/utils/calendar/types";

export type CalendarPickerDialogProps = {
	open: boolean;
	calendars: readonly CalendarSource[];
	hiddenIds: readonly string[];
	onsave: (hiddenIds: string[]) => void;
};
