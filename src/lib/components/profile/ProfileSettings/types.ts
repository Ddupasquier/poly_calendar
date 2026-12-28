import type { User } from "@supabase/supabase-js";
import type { UserSettings } from "$lib/utils/profile/profileRecords";

export type ProfileSettingsProps = {
	user: User;
	settings: UserSettings;
};
