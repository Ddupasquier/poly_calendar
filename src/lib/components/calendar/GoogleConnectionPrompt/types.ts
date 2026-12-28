import type { User } from "@supabase/supabase-js";

export type GoogleConnectionPromptProps = {
	user: User;
	/** Google was connected before, but its permission has run out. */
	expired: boolean;
	onconnected: () => void;
};
