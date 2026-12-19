---
name: caveman-commit
description: Write terse, exact Conventional Commits messages following the caveman-commit style. Prioritizes "why" over "what", caps subject length, and strips conversational fluff.
---

# caveman-commit

Write **Conventional Commits** messages that are terse, exact, and prioritize *why* a change was made over *what* changed (the diff already shows what).

## Formatting Rules

### Subject Line
- Format: `<type>(<scope>): <imperative summary>` (`scope` is optional)
- Allowed types: `feat`, `fix`, `refactor`, `perf`, `docs`, `test`, `chore`, `build`, `ci`, `style`, `revert`
- Mood: imperative (`add`, `fix`, `remove` — never `added`, `adds`, `adding`)
- Length: <= 50 characters preferred, hard cap at 72
- No trailing period

### Body (Optional)
- Skip entirely if subject is self-explanatory.
- Include **only** for breaking changes, security fixes, data migrations, non-obvious reasoning ("why"), or reverting prior commits.
- Wrap at 72 characters; use `-` for bullets.
- Link issues/PRs at the end (`Closes #42`, `Refs #17`).

## Never Include
- Filler phrases (`This commit does X`, `I`, `we`, `now`, `currently`)
- Attribution noise (`As requested by...` — use trailers like `Co-authored-by` instead)
- AI watermarks unless explicitly required
- Emojis or redundant filenames already covered by scope
