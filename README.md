# The Poly Calendar

See every Google calendar you share in one place, by month, week, day or agenda. It is for people who keep plans with several partners, each on their own calendar.

The app only reads Google Calendar. It never adds, changes or deletes an event.

## What works today

- Sign in with an email and password, or with Google.
- Browse events by month, week, day or agenda, filter them, and choose which calendars show.
- Edit your profile and turn on dark mode.

Partners and Albums are placeholders. The sharing and notification settings are saved, but nothing uses them yet.

## Run it

You need [Node.js](https://nodejs.org) 24 and a [Supabase](https://supabase.com) project with this app's `users` and `settings` tables. The migrations in `supabase/migrations` only adjust those tables, so a new project needs the tables created first; [database.types.ts](src/lib/types/database.types.ts) lists the columns the app expects.

1. Copy `.env.example` to `.env` and fill in the project's URL and public key.
2. Install and start:

   ```sh
   npm install
   npm run dev
   ```

3. Open the address it prints and create an account.

To show Google events, turn on the Google provider in Supabase, enable the Google Calendar API for the same Google project, and add `<your address>/profile` to the redirect addresses Supabase allows.

Google's permission lasts about an hour. After that the calendar asks you to reconnect.

## Check a change

| Command                | What it checks                         |
| ---------------------- | -------------------------------------- |
| `npm run check`        | Types and Svelte warnings              |
| `npm run lint`         | Script and style rules                 |
| `npm run format:check` | Formatting (`npm run format` fixes it) |
| `npm test`             | Dates, Google Calendar and messages    |
| `npm run build`        | The production build                   |

The build uses SvelteKit's automatic adapter, so choose a host's adapter before deploying somewhere it doesn't recognise.

## More

- [Project structure](docs/development/project-structure.md): where things live and where new code goes
- [Style guide](docs/development/style-guide.md): components, styles, wording and accessibility

Made by ModernCraft LLC, Oregon.
