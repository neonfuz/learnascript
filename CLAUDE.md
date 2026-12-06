# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Learn A Script (learnascript.xyz) teaches writing systems with flashcards. The learner picks a script, browses its chart, then takes a quiz by typing each character's romanization. The site is fully static: `@sveltejs/adapter-static` prerenders every page at build time, and Netlify serves `build/` (`netlify.toml`). Nothing runs on a server.

Stack: Svelte 5 (runes only), SvelteKit 3, Vite 8, TypeScript, Vitest, ESLint and Prettier, pnpm. SvelteKit 3 differs from older examples:

- There's no `svelte.config.js`. Kit options go in the `sveltekit()` plugin in `vite.config.ts`.
- There's no `$lib`. Import with `#lib/...` (package.json `imports`) and include the `.js` extension: `#lib/scripts/registry.js`.
- Use `$app/state`, not `$app/stores`. Build links with `resolve('/study/[id]', { id })` and static file URLs with `asset('favicon.png')` from `$app/paths`.

## Commands

```bash
pnpm dev       # dev server
pnpm build     # prerender into build/; fails if any script's data is invalid
pnpm preview   # serve build/ (restart it after rebuilding)
pnpm check     # svelte-check: types and a11y
pnpm lint      # prettier --check, then eslint with typed rules
pnpm format    # prettier --write
pnpm test      # every test, once
pnpm vitest run src/lib/quiz/quiz.test.ts -t normalizeAnswer   # one file or test
```

`check`, `lint`, `test` and `build` all pass with no errors or warnings; keep it that way. Vitest runs plain TypeScript tests in Node only, so logic belongs in `.ts` modules where it can be tested, not in components.

pnpm 11 refuses to run dependencies' build scripts unless `pnpm-workspace.yaml` allows them (`allowBuilds`). If a new dependency needs one, add it there deliberately.

## How it fits together

- **Script data** lives in `src/lib/scripts/`:
  - `data/<id>.csv` has one row per character, with columns `char,[lower,]roman,ipa`.
  - `registry.ts` lists every script with its id, display name, BCP 47 `lang`, `dir`, `cased`, `ready` or `planned`, and an optional `layout`. Planned scripts appear on the home page without a link.
  - `layouts.ts` holds chart arrangements as data: sections, then rows, then cells. A cell is a glyph from the CSV (either case) or `null` for a gap, and `grid: true` keeps columns aligned (the kana table). A script without a layout gets the default from `resolve.ts`: for cased scripts the uppercase letters above the lowercase ones, otherwise one row in CSV order.
- **Loading:** `src/lib/server/scripts.ts` bundles the CSVs with `import.meta.glob(..., { query: '?raw' })`, parses them with PapaParse, validates them with `validate.ts`, and returns `{ script, characters, layout }`. `src/routes/study/[id]/+layout.server.ts` passes that to both study pages, and the `+page.server.ts` files export `entries` so every ready script is prerendered. None of this reaches the browser.
- **Chart page** (`/study/[id]`):
  - `Chart.svelte` draws any layout as buttons.
  - `selection.svelte.ts` tracks the previewed cell and the batch selected by clicking or tapping chart cells. The Study link carries the selected glyphs to the quiz.
  - `InfoPanel.svelte` shows the selected glyph, quiz spelling and optional IPA pronunciation.
  - On narrow screens a container query transposes grid sections. Their cells go into the page column by column, so focus order stays in gojūon order either way.
- **Quiz** (`/study/[id]/quiz`):
  - The logic is plain TypeScript in `quiz/quiz.ts`:
    - answer normalization: NFKC, curly quotes to ASCII, trim, lowercase;
    - questions for each case mode;
    - full quizzes avoid immediate repeats when possible; selected batches support a shuffled number of copies per glyph or unlimited practice, with a retry for characters revealed in a finite session;
    - score = answers given without revealing / all answers.
  - `Quiz.svelte` accepts an answer as soon as it matches. Enter or the Reveal button shows the answer.
  - For cased scripts, the learner picks Uppercase, Lowercase or Both, saved per script in localStorage by `storage.ts`.
- **Displaying glyphs:** always go through `displayGlyph()` in `scripts/display.ts`, which draws combining marks such as Thai vowel signs on a dotted circle. Put the script's `lang` and `dir` on elements that contain its text.
- **Theme:**
  - Dark mode is the `dark` class on `<html>`. An inline script in `src/app.html` sets it before first paint from localStorage (`theme`) or the OS preference, and `theme/theme.svelte.ts` keeps it in sync and saves the user's choice.
  - `src/app.css` defines the color variables for both themes; use them rather than hardcoded colors.
  - A `<section>` directly inside `header` or `main` is a card. The dark mode toggle sits in the header card beside the title.
- **Prerendering:** every page is rendered at build time, so code that uses `localStorage`, `window` or randomness must run in the browser (`onMount` or `$effect`), not while rendering.

## Script data rules

`validate.ts` enforces these, and `pnpm build` fails with a list of problems if any script breaks them:

- Every row has a non-empty `char` and `roman`. The CSVs can't contain comments, because every non-blank line after the header is a row. Unknown columns are rejected.
- `roman` is what the learner types: lowercase printable ASCII with no spaces. `'` and `"` are fine; the quiz turns iOS curly quotes back into them.
- Spell the sound, not the letter name: Greek Β is `v`, not `beta`. Romanizations may repeat across rows.
- Cased scripts have `lower` on every row, and uncased scripts on none.
- No glyph appears in two rows, and every glyph appears in its layout exactly once.
- `ipa` is optional and appears as a pronunciation guide in the chart.

## Adding a script

1. Write `src/lib/scripts/data/<id>.csv` in the order the script is traditionally taught. Use its most standard romanization (Hepburn, Pinyin, Revised Romanization, RTGS, ...), adapted so it can be typed.
2. Add an entry to `registry.ts`. If the script is traditionally arranged in groups or a grid, add a layout to `layouts.ts`.
3. Run `pnpm test` and `pnpm build`; they report anything inconsistent.
