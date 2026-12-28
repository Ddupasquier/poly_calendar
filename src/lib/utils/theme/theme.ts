import {
	readDevicePreference,
	saveDevicePreference,
} from "$lib/utils/storage/devicePreferences";

/** The account setting owns the theme; the device copy avoids a flash on load. */
export function applyTheme(darkMode: boolean): void {
	document.documentElement.dataset.theme = darkMode ? "dark" : "light";
	saveDevicePreference("dark-mode", darkMode);
}

export function applySavedTheme(): void {
	applyTheme(readDevicePreference("dark-mode") === true);
}
