export type AppNavigationProps = {
	currentPath: string;
	onsignout: () => Promise<void>;
};
