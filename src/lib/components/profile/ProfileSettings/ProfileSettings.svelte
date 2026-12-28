<script lang="ts">
	import ToggleSwitch from "$lib/components/common/forms/ToggleSwitch/ToggleSwitch.svelte";
	import Panel from "$lib/components/common/view/Panel/Panel.svelte";
	import { notify } from "$lib/state/toasts.svelte";
	import { connectGoogleCalendar } from "$lib/utils/calendar/calendarAccess";
	import {
		saveSetting,
		type SettingColumn,
	} from "$lib/utils/profile/profileRecords";
	import { applyTheme } from "$lib/utils/theme/theme";
	import type { ProfileSettingsProps } from "./types";

	// These columns are named for privacy, but the app has always stored true
	// for public, so their labels say "public".
	const SHARING_SETTINGS: { column: SettingColumn; label: string }[] = [
		{ column: "profile_visibility_public", label: "Public profile" },
		{ column: "calendar_privacy_enabled", label: "Public calendar" },
		{ column: "album_privacy_enabled", label: "Public photos" },
		{ column: "email_notifications_enabled", label: "Email notifications" },
		{ column: "push_notifications_enabled", label: "Push notifications" },
	];

	let { user, settings }: ProfileSettingsProps = $props();

	let current = $derived({ ...settings });
	let savingColumn = $state<SettingColumn | null>(null);

	async function changeSetting(column: SettingColumn, value: boolean) {
		savingColumn = column;
		const saved = await saveSetting(user.id, column, value);
		savingColumn = null;
		if (saved) current = { ...current, [column]: value };
		else
			notify(
				"That wasn’t saved. Check your connection and try again.",
				"danger",
			);
		return saved;
	}

	async function changeDarkMode(value: boolean) {
		if (await changeSetting("theme_dark_mode_enabled", value))
			applyTheme(value);
	}

	async function changeGoogleCalendar(value: boolean) {
		if (!value) {
			if (await changeSetting("google_calendar_integration", false))
				notify("Google Calendar is off. Your Google events are unchanged.");
			return;
		}
		savingColumn = "google_calendar_integration";
		const outcome = await connectGoogleCalendar(user);
		savingColumn = null;
		if (!outcome.ok) notify(outcome.message, "danger");
		else current = { ...current, google_calendar_integration: true };
	}
</script>

<Panel title="Appearance">
	<ToggleSwitch
		label="Dark mode"
		checked={current.theme_dark_mode_enabled === true}
		disabled={savingColumn !== null}
		onchange={changeDarkMode}
	/>
</Panel>
<Panel title="Connections">
	<ToggleSwitch
		label="Google Calendar"
		description="Shows your Google events here. The app only reads them."
		checked={current.google_calendar_integration}
		disabled={savingColumn !== null}
		onchange={changeGoogleCalendar}
	/>
</Panel>
<Panel
	title="Sharing and notifications"
	description="Nothing is shared or sent yet. Your choices are saved for when these features arrive."
>
	{#each SHARING_SETTINGS as setting (setting.column)}
		<ToggleSwitch
			label={setting.label}
			checked={current[setting.column] === true}
			disabled={savingColumn !== null}
			onchange={(value) => changeSetting(setting.column, value)}
		/>
	{/each}
</Panel>
