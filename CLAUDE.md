# Project Instructions

## Tech Stack

- Node.js
- Git
- GitHub
- Cursor IDE

## Coding Style

- Use JavaScript
- Write clean code
- Keep functions small
- Add comments where needed

## Git

Use Conventional Commits.

## Formatting

Keep README updated.

## Commit Convention

Use Conventional Commits:

- feat:
- fix:
- docs:
- chore:

## Forms & Validation

- Any form with required or constrained fields must keep the submit button
  disabled until every field passes validation. Never ship a submit button
  that's clickable regardless of form state.
- Every validated field needs a visible inline error message tied to the
  failure (e.g. "Email is required", "Passwords do not match"), not just
  a red border or console warning.
- Password/credential fields require explicit rules stated up front
  (min length, confirm-match) and must be implemented even if the prompt
  requesting the form doesn't repeat them. Check the spec, don't assume
  the AI will infer them.

## Accessibility

- Any state change that isn't visually obvious in context (save
  confirmations, async success/error messages) must be wrapped in an
  aria-live="polite" region. A text change alone is not accessible.
- When two elements in the same form can share an accessible name (e.g. a
  text input labeled "Email" and a radio option also labeled "Email"),
  don't rely on getByLabelText in tests or aria-label alone in code.
  Scope by role (getByRole('textbox', { name: ... })) or rename one of
  them to avoid the collision.

## Prompting AI Tools

- Never accept a single vague prompt as final for anything touching
  validation, auth, or accessibility. Vague prompts reliably produce
  code that runs but silently skips constraints (missing fields, missing
  validation, missing a11y) while sometimes adding unrequested scope.
- Precise prompts must include file references, explicit per-field
  constraints, expected behavior examples, and a verification step
  ("write it, then write tests and run them"). Treat passing tests as the
  bar for "done," not visual inspection alone.