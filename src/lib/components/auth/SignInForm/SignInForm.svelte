<script lang="ts">
	import GoogleG from "$lib/assets/icons/GoogleG/GoogleG.svelte";
	import ActionButton from "$lib/components/common/buttons/ActionButton/ActionButton.svelte";
	import StatusMessage from "$lib/components/common/feedback/StatusMessage/StatusMessage.svelte";
	import TextField from "$lib/components/common/forms/TextField/TextField.svelte";
	import {
		continueWithGoogle,
		createAccount,
		signInWithPassword,
	} from "$lib/utils/auth/authentication";
	import type { SignInFormProps } from "./types";

	let { onsignedin }: SignInFormProps = $props();

	let creatingAccount = $state(false);
	let email = $state("");
	let password = $state("");
	let pending = $state<"password" | "google" | null>(null);
	let failure = $state<string | null>(null);
	let confirmationSentTo = $state<string | null>(null);

	function switchMode() {
		creatingAccount = !creatingAccount;
		failure = null;
		confirmationSentTo = null;
	}

	async function submit(event: SubmitEvent) {
		event.preventDefault();
		if (pending) return;
		pending = "password";
		failure = null;
		confirmationSentTo = null;
		const outcome = creatingAccount
			? await createAccount(email, password)
			: await signInWithPassword(email, password);
		pending = null;
		if (!outcome.ok) failure = outcome.message;
		else if (creatingAccount) confirmationSentTo = email;
		else onsignedin();
	}

	async function useGoogle() {
		pending = "google";
		failure = null;
		const outcome = await continueWithGoogle();
		if (outcome.ok) return;
		pending = null;
		failure = outcome.message;
	}
</script>

<div class="sign-in-form">
	<h1 class="sign-in-form__title">
		{creatingAccount ? "Create your account" : "Sign in"}
	</h1>

	{#if failure}<StatusMessage tone="danger">{failure}</StatusMessage>{/if}
	{#if confirmationSentTo}
		<StatusMessage tone="success" title="Check your email">
			Open the link we sent to {confirmationSentTo} to finish creating your account.
		</StatusMessage>
	{/if}

	<form class="sign-in-form__fields" onsubmit={submit}>
		<TextField
			id="email"
			label="Email"
			type="email"
			autocomplete="email"
			required
			bind:value={email}
		/>
		<TextField
			id="password"
			label="Password"
			type="password"
			autocomplete={creatingAccount ? "new-password" : "current-password"}
			minlength={creatingAccount ? 6 : undefined}
			hint={creatingAccount ? "At least 6 characters." : undefined}
			required
			bind:value={password}
		/>
		<ActionButton
			type="submit"
			variant="primary"
			fullWidth
			busy={pending === "password"}
			disabled={pending !== null}
		>
			{creatingAccount ? "Create account" : "Sign in"}
		</ActionButton>
	</form>

	<p class="sign-in-form__divider"><span>or</span></p>

	<ActionButton
		fullWidth
		busy={pending === "google"}
		disabled={pending !== null}
		onclick={useGoogle}
	>
		<GoogleG /> Continue with Google
	</ActionButton>

	<p class="sign-in-form__switch">
		{creatingAccount ? "Already have an account?" : "New here?"}
		<ActionButton
			variant="ghost"
			size="small"
			disabled={pending !== null}
			onclick={switchMode}
		>
			{creatingAccount ? "Sign in" : "Create an account"}
		</ActionButton>
	</p>
</div>

<style lang="scss">
	@use "./SignInForm.scss";
</style>
