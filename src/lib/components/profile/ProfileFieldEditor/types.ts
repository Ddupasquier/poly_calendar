import type { EditableProfileField } from "$lib/utils/profile/profileFields";

export type ProfileFieldEditorProps = {
	field: EditableProfileField;
	value: string;
	userId: string;
};
