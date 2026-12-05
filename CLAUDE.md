# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Learn A Script teaches writing systems with flashcards: pick a script, browse its chart, then get quizzed by typing each character's romanization. It is a SvelteKit app deployed to learnascript.xyz by Netlify (`@sveltejs/adapter-auto`). There is no backend: each study page fetches its script's data from `static/langs/<id>.csv` in the browser.

Stack: SvelteKit 2, Svelte 4 syntax (`export let`, `$:`, `on:click`; no runes), Vite 5, plain JS with JSDoc types, pnpm. `papaparse` parses the CSVs and `svelte-mui` supplies the quiz text field. `rxdb`, `rxjs`, and `svelte-loadable` are installed but unused.

## Commands

```bash
pnpm dev     # dev server; each script lives at /study/<id>
pnpm build
pnpm check   # svelte-check (types + a11y)
pnpm lint    # currently crashes, see below
```

There is no test suite. Verify changes with `build` and `check`, and by using the chart and quiz of each affected script in the dev server.

Tooling state as of 2026-12-04:

- **pnpm 11:** `pnpm install` exits with `ERR_PNPM_IGNORED_BUILDS` because the repo doesn't record whether esbuild, @parcel/watcher, rxdb, and svelte-preprocess may run build scripts. The packages still get installed, but pnpm 11 repeats that check before every script, so a plain `pnpm build` fails too. Run scripts as `pnpm --config.verify-deps-before-run=false <script>`, and don't commit the placeholder `pnpm-workspace.yaml` that pnpm writes.
- **`check`** reports 85 errors and 38 warnings before any change: implicit `any` from `strict` + `checkJs` in the chart layouts and `util.js`, missing `@types/papaparse`, and a11y warnings about click handlers on non-interactive elements. Make sure a change doesn't raise the counts. The script doesn't run `svelte-kit sync`, so build once on a fresh clone or the counts come out higher.
- **`lint`** crashes: `.eslintrc.cjs` still configures the old `svelte3` plugin and processor, but `package.json` installs `eslint-plugin-svelte`.

## How it fits together

- The `languages` array in `src/routes/+page.svelte` is the list of scripts. `wip: true` files an entry under "Planned"; its study page fails to load until the CSV exists.
- `src/routes/study/[lang]/+page.svelte` loads the CSV with `getlang()` (`src/lib/util.js`), shows `Info` beside `Chart`, and swaps in `Quiz` when Study is clicked.
- `Chart.svelte` picks the layout component for the script id from `pathMap`. Layouts receive `chars` (the parsed rows) and `bind:info`, the hovered or click-pinned row that `Info.svelte` displays.
- `Quiz.svelte` shows random rows (never the same one twice in a row) and advances as soon as `input.toLowerCase() === row.roman`. Clicking the character speaks it and double-clicking reveals the answer; the score counts answers given without a reveal. The study page hardcodes `options.cases = 1`, so the quiz only ever shows `char`; lowercase `char2` appears only in charts.
- `pronunciation.js` speaks `row.pronunciation` if present, otherwise `row.roman`, with `utterance.lang = langMap[id]` (the raw id if unmapped). The browser chooses the voice from that tag: `getVoicesForLanguage()` always returns `[]` because nothing calls `initializeSpeechSynthesis()`.
- `src/lib/state.js` holds the only stores: `dark` (toggled from the footer, `WIP.svelte`) and `pronunciationRate`, the one value saved to localStorage. Quiz progress isn't stored anywhere.
- Dark mode is the `.dark` class on `#app`: `src/routes/style.css` overrides `--font-color`, `--link-color`, and `--box-color` under it and fades in the dark background image. Only colors that use those variables adapt.

## Script data (`static/langs/<id>.csv`)

Parsed by PapaParse with `header: true` and no comment handling, so every non-blank line after the header becomes a row.

| Column          | Meaning                                                                                                                                                                                                        |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `char`          | The character; the uppercase form in bicameral scripts.                                                                                                                                                        |
| `char2`         | Lowercase form. Bicameral scripts only; shown by `Euro.svelte`.                                                                                                                                                |
| `Scholarly`     | Academic transliteration in the bicameral CSVs. No code reads it.                                                                                                                                              |
| `roman`         | What the learner types. Lowercase (only the input is lowercased before comparing) and typable on a plain US keyboard: ASCII, no diacritics. Spell the sound, not the letter name (Greek Β is `v`, not `beta`). |
| `ipa`           | IPA without slashes (the UI adds them), in standard notation such as `sˤ` rather than `ṣ`. May be empty.                                                                                                       |
| `pronunciation` | Optional text for speech when `roman` isn't speakable. Arabic needs it because its Arabizi `roman` values (`7`, `9`, `3`, ...) would be read out as numbers.                                                   |

Nothing validates these files, so keep to these rules:

- One row per character, a non-empty `roman` in every row, and no `#` comment lines. A comment line becomes a quiz question that can't be answered, and a duplicated row is quizzed twice as often and can appear twice in a chart.
- The `JP`, `Arabic`, `Bopomofo`, `Hangul`, and `Georgian` layouts place characters with `chars.find(({roman}) => roman === ...)`, so `roman` must be unique within those scripts or later duplicates silently drop out of the chart. `Euro` and `Thai` don't look characters up by `roman`, so shared romanizations are fine there.

## Adding a script

1. Research the script's traditional ordering and its most standard romanization (Hepburn, Pinyin, Revised Romanization, RTGS, ...), then write `static/langs/<id>.csv`. `<id>` is the URL segment and the key used when registering.
2. Bicameral alphabets can reuse `Euro.svelte` (a `char` row above a `char2` row). Other scripts get their own layout that follows how the script is traditionally taught, as the existing ones do: gojūon grid, Bopomofo phonetic groups, Hangul consonant/vowel groups, Thai consonant classes, Arabic with `dir="rtl"`. Copy the hover and click-to-pin handlers from an existing layout and render `''` for empty cells.
3. Register `<id>` in three places: the `languages` array in `src/routes/+page.svelte`, `pathMap` in `src/lib/Chart/Chart.svelte`, and `langMap` in `src/lib/pronunciation.js` (the BCP 47 tag for the speech voice).
4. Changing a shared layout affects all of its scripts: `Euro` serves russian, greek, and armenian; `JP` serves hiragana and katakana.
