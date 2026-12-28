export type CheckboxOption = {
	id: string;
	label: string;
};

export type CheckboxGroupProps = {
	legend: string;
	options: readonly CheckboxOption[];
	/** The ids of the ticked options. */
	selected: string[];
};
