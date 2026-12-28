export type TabLink = {
	id: string;
	label: string;
	href: string;
};

export type TabNavigationProps = {
	label: string;
	tabs: readonly TabLink[];
	current: string;
};
