export type ToggleSwitchProps = {
	label: string;
	description?: string;
	checked: boolean;
	disabled?: boolean;
	onchange: (checked: boolean) => void;
};
