# Style guide

## Components

- Use Svelte 5 runes, snippets and `onclick`-style events.
- Put prop types in `types.ts`, not inline.
- Choose looks with a named prop, such as `variant="danger"`, rather than passing classes in.
- Name things for what they do. Spell words out.
- Comment on why, not what.

## Styles

| To change             | Edit                                       |
| --------------------- | ------------------------------------------ |
| Colors                | `src/styles/settings/_colors.scss`         |
| Spacing, sizes, radii | `src/styles/settings/_sizing.scss`         |
| Type                  | `src/styles/settings/_typography.scss`     |
| Breakpoints           | `src/styles/_breakpoints.scss`             |
| Token names           | `src/styles/_tokens.scss`                  |
| Bare elements         | `src/styles/app.scss`                      |
| One component         | The `.scss` file in the component's folder |

- Components use tokens such as `var(--color-surface)`, never a raw color. Each token has a light and a dark value.
- Class names follow `block__element` and `block--modifier`.
- For narrow screens, use `@include bp.below(bp.$tablet)`.
- Separate surfaces with a border or a background, not a shadow.

## Behaviour

- A control does what its label says. If a feature isn't built, say so instead of showing a control that does nothing.
- Say something succeeded only after it has.
- Show loading, empty and failed states. Keep what is already on screen while more loads.
- When a save fails, keep what the person typed and say what to do next.
- Views people return to have their own address.

## Wording

- Use sentence case and short, everyday words.
- Name the outcome on a button: "Create account", not "Submit".
- Never show a provider's raw error or an error code.
- Page titles put the page first and the app name last.

## Accessibility

Aim for WCAG 2.2 AA.

- Use the native element first: `button`, `a`, `dialog`, `fieldset`.
- Every control has a visible label or an accessible name.
- Everything works with a keyboard, focus is always visible, and closing a dialog or an editor returns focus to where it was opened.
- Touch targets are 44px (`--control-size`). Compact controls, such as events in the desktop month grid, are at least 24px.
- Never use color alone to carry meaning.
- Motion respects the reduced-motion setting.

Check a visual change at phone and desktop widths, in light and dark.
