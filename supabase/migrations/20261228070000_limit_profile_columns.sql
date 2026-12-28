-- Row policies decide whose row a person can change, not which columns. With
-- full table access, anyone signed in could set their own role, account type or
-- subscription, either on their profile or while first creating it. Column
-- privileges close that. Trusted server code (service_role) is unchanged.

begin;

-- These gave every visitor every row. They are gone from the live project, but
-- older backups still contain them.
drop policy if exists admin_read_all on public.users;
drop policy if exists admin_write_all on public.users;

revoke all on table public.users from anon, authenticated, authenticator;
revoke all on table public.settings from anon, authenticated;

grant select on table public.users, public.settings to authenticated;

-- A first visit creates the profile; every other column starts at its default.
grant insert (user_uuid, email) on table public.users to authenticated;

grant update (
	username, first_name, last_name, phone, language, birthday, about, updated_at
) on table public.users to authenticated;

-- Creating a profile also creates its settings, as the same person.
grant insert (user_uuid) on table public.settings to authenticated;

grant update (
	calendar_privacy_enabled, album_privacy_enabled, profile_visibility_public,
	email_notifications_enabled, push_notifications_enabled,
	theme_dark_mode_enabled, google_calendar_integration
) on table public.settings to authenticated;

-- A profile's email must be the one the person signed in with, so nobody can
-- claim someone else's address first.
drop policy if exists insert_user_data on public.users;
create policy insert_user_data on public.users for insert to authenticated
	with check (
		user_uuid = (select auth.uid())
		and lower(email) = lower((select auth.jwt()) ->> 'email')
	);

commit;
