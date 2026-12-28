# Project structure

```text
src/
  routes/                 Pages: load data, arrange components
  lib/
    assets/icons/         One folder per icon
    components/
      app/                Navigation and toasts, shown around every page
      common/             Reusable controls that know nothing about calendars
      auth/ calendar/ profile/
    config/               Site name, navigation, public pages
    state/                Shared reactive state (*.svelte.ts)
    supabase/             The Supabase client
    types/                Generated database types
    utils/<domain>/       Logic without a user interface
  styles/                 Settings, tokens, breakpoints, base styles
tests/lib/                Mirrors src/lib
```

## Where new code goes

- **A component** gets its own folder, named after it: `Component.svelte`, `Component.scss` and `types.ts` for its props. Leave out a file it doesn't need.
- **Something two features use** goes in `components/common`. Until then it stays with its feature.
- **Logic** goes in `utils/<domain>`, where it can be tested without a browser. Components call it; it never imports a component.
- **A page** stays thin. Its `+page.ts` loads data and guards access, and its `+page.svelte` arranges components.

## How data flows

- `routes/+layout.ts` finds the signed-in person. Everyone else goes to `/login`, except on the pages listed in `PUBLIC_PATHS`. Database policies, not this check, are what protect the data.
- Every page renders in the browser, because the session is stored there.
- The calendar's view and day are in the address, so a view can be bookmarked and Back works.
- `loadCalendarSnapshot` always answers with a status: `ready`, `disconnected`, `expired` or `unavailable`. The calendar page has a screen for each.
- Hidden calendars and the last view are remembered per device with `devicePreferences.ts`. Profile and settings are saved in Supabase.

## Dates

A calendar day is text such as `2026-12-28`, never a `Date`. This keeps all-day events on the right day in every time zone. Google's end date for an all-day event is the day after it finishes, and `googleCalendarEvents.ts` converts it once so that nothing else has to.

## Database types

After changing the schema, regenerate `src/lib/types/database.types.ts` with the Supabase CLI. Don't edit it by hand.
