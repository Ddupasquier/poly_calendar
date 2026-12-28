export type EditableProfileColumn =
	| "username"
	| "first_name"
	| "last_name"
	| "phone"
	| "language"
	| "birthday"
	| "about";

export type EditableProfileField = {
	column: EditableProfileColumn;
	label: string;
	type: "text" | "tel" | "date";
	maxLength?: number;
	autocomplete?: "username" | "given-name" | "family-name" | "tel" | "bday";
	hint?: string;
};

/** Limits match the columns of the users table. */
export const ACCOUNT_FIELDS: readonly EditableProfileField[] = [
	{
		column: "username",
		label: "Username",
		type: "text",
		maxLength: 50,
		autocomplete: "username",
		hint: "Letters, numbers and symbols, with no spaces.",
	},
	{
		column: "first_name",
		label: "First name",
		type: "text",
		maxLength: 100,
		autocomplete: "given-name",
	},
	{
		column: "last_name",
		label: "Last name",
		type: "text",
		maxLength: 100,
		autocomplete: "family-name",
	},
	{
		column: "phone",
		label: "Phone",
		type: "tel",
		maxLength: 20,
		autocomplete: "tel",
	},
];

export const PERSONAL_FIELDS: readonly EditableProfileField[] = [
	{ column: "language", label: "Language", type: "text", maxLength: 50 },
	{
		column: "birthday",
		label: "Birthday",
		type: "date",
		autocomplete: "bday",
	},
	{ column: "about", label: "About", type: "text", maxLength: 500 },
];

/** Plain wording for a refused save, from the database's error code. */
export function profileSaveFailureMessage(
	column: EditableProfileColumn,
	errorCode: string | undefined,
): string {
	if (column === "username" && errorCode === "23505")
		return "That username is taken. Choose another.";
	if (column === "username" && errorCode === "23514")
		return "Usernames can’t contain spaces or accented letters.";
	return "That wasn’t saved. Check your connection and try again.";
}
