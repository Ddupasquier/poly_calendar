/**
 * Small preferences that belong to this device, such as the last calendar view.
 * Browsers can refuse storage, so reads fall back and failed writes are dropped.
 */
const KEY_PREFIX = "poly-calendar:";

export function readDevicePreference(name: string): unknown {
	try {
		const stored = localStorage.getItem(KEY_PREFIX + name);
		return stored === null ? null : JSON.parse(stored);
	} catch {
		return null;
	}
}

export function saveDevicePreference(name: string, value: unknown): void {
	try {
		localStorage.setItem(KEY_PREFIX + name, JSON.stringify(value));
	} catch {
		// The preference applies until the page closes.
	}
}
