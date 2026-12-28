<script lang="ts">
	import { format, parseISO } from "date-fns";
	import Panel from "$lib/components/common/view/Panel/Panel.svelte";
	import ProfileFieldEditor from "$lib/components/profile/ProfileFieldEditor/ProfileFieldEditor.svelte";
	import {
		ACCOUNT_FIELDS,
		PERSONAL_FIELDS,
	} from "$lib/utils/profile/profileFields";
	import type { ProfileDetailsProps } from "./types";

	let { user, profile }: ProfileDetailsProps = $props();

	const formatDay = (value: string | null | undefined) =>
		value ? format(parseISO(value), "MMMM d, yyyy") : "Unknown";
</script>

<Panel title="Account">
	{#each ACCOUNT_FIELDS as field (field.column)}
		<ProfileFieldEditor
			{field}
			value={profile[field.column] ?? ""}
			userId={user.id}
		/>
	{/each}
</Panel>
<Panel title="About you">
	{#each PERSONAL_FIELDS as field (field.column)}
		<ProfileFieldEditor
			{field}
			value={profile[field.column] ?? ""}
			userId={user.id}
		/>
	{/each}
</Panel>
<Panel title="Sign-in">
	<dl class="profile-details">
		<dt>Email</dt>
		<dd>
			{user.email ?? "None"}
			({user.email_confirmed_at ? "confirmed" : "not confirmed"})
		</dd>
		<dt>Member since</dt>
		<dd>{formatDay(profile.created_at ?? user.created_at)}</dd>
		<dt>Last sign-in</dt>
		<dd>{formatDay(user.last_sign_in_at)}</dd>
	</dl>
</Panel>

<style lang="scss">
	@use "./ProfileDetails.scss";
</style>
