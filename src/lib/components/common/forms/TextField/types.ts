import type { HTMLInputAttributes } from "svelte/elements";

export type TextFieldProps = Omit<HTMLInputAttributes, "value" | "id"> & {
	id: string;
	label: string;
	value: string;
	type?: "text" | "email" | "password" | "tel" | "date";
	hint?: string;
	error?: string | null;
	/** Puts the cursor here when the field appears. */
	focusOnMount?: boolean;
};
