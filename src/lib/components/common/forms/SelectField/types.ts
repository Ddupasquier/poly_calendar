export type SelectOption = {
	value: string;
	label: string;
};

export type SelectFieldProps = {
	id: string;
	label: string;
	value: string;
	options: readonly SelectOption[];
};
