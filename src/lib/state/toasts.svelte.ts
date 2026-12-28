export type ToastTone = "success" | "danger";

export type Toast = {
	id: number;
	tone: ToastTone;
	message: string;
};

let nextToastId = 1;

/** Short confirmations, announced through a polite live region. */
export const toasts = $state<Toast[]>([]);

export function notify(
	message: string,
	tone: ToastTone = "success",
	durationMs = 6000,
): void {
	const id = nextToastId++;
	toasts.push({ id, tone, message });
	setTimeout(() => dismissToast(id), durationMs);
}

export function dismissToast(id: number): void {
	const index = toasts.findIndex((toast) => toast.id === id);
	if (index >= 0) toasts.splice(index, 1);
}
