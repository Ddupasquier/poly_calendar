import type { User } from "@supabase/supabase-js";
import type { UserProfile } from "$lib/utils/profile/profileRecords";

export type ProfileDetailsProps = {
	user: User;
	profile: UserProfile;
};
