const MESSAGES: Record<string, string> = {
	invalid_credentials: "That email and password don’t match an account.",
	email_not_confirmed:
		"Confirm your email first. Open the link we sent you, then sign in.",
	user_already_exists: "That email already has an account. Sign in instead.",
	email_exists: "That email already has an account. Sign in instead.",
	weak_password: "Choose a longer or less common password.",
	email_address_invalid: "Enter a valid email address.",
	signup_disabled: "New accounts are closed right now.",
	otp_expired: "That link has expired or was already used.",
	over_email_send_rate_limit:
		"Too many emails were sent. Wait a few minutes, then try again.",
	over_request_rate_limit:
		"Too many attempts. Wait a few minutes, then try again.",
};

/** Plain wording for a sign-in failure; the provider's own text is never shown. */
export function authFailureMessage(
	error: { code?: string | undefined } | null,
	fallback: string,
): string {
	return (error?.code && MESSAGES[error.code]) || fallback;
}
