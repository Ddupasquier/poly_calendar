<script lang="ts">
	import { goto } from "$app/navigation";
	import SignInForm from "$lib/components/auth/SignInForm/SignInForm.svelte";
	import {
		pageTitle,
		SITE_CREDIT,
		SITE_DESCRIPTION,
		SITE_NAME,
	} from "$lib/config/site";
</script>

<svelte:head><title>{pageTitle("Sign in")}</title></svelte:head>

<div class="login-page">
	<div class="login-page__intro">
		<p class="login-page__name">{SITE_NAME}</p>
		<p>{SITE_DESCRIPTION}</p>
	</div>
	<SignInForm onsignedin={() => goto("/calendar", { invalidateAll: true })} />
	<p class="login-page__credit">{SITE_CREDIT}</p>
</div>

<style lang="scss">
	@use "./page.scss";
</style>
