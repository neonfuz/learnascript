# LearnAScript - Architecture Reference

## Project Overview
SvelteKit-based language learning web app for teaching writing scripts (alphabets) via flashcard quizzes. Deployed at learnascript.xyz (Netlify). Currently supports Russian Cyrillic, Japanese Hiragana/Katakana, and Bopomofo (Chinese).

## Tech Stack
- **SvelteKit** (next branch, file-based routing) + Svelte 3.48 + Vite 3.1
- **TypeScript 4.5** with allowJs (mixed JS/TS codebase)
- **papaparse** for CSV parsing, **svelte-mui** for components
- **pnpm** (engine-strict enforced)
- **Note**: rxdb/rxjs installed but completely unused (TODO: progress persistence)

## Critical Architecture Patterns

### 1. CSV-Based Data Model
- All language data in `/static/langs/*.csv` (client-side parsed)
- **Russian (bicameral)**: `char, char2, Scholarly, roman, ipa, pronunciation` (char2 = lowercase variant)
- **Japanese (unicameral)**: `char, roman, ipa, pronunciation`
- Answer checking uses `roman` field (case-insensitive)
- **ipa** field: IPA phonetic transcription for pronunciation display (required for all languages)
- **pronunciation** field (optional): Pronounceable text for speech synthesis. Used when `roman` field contains typing-optimized romanizations that don't work well for speech (e.g., Arabic chat alphabet). Priority: pronunciation > roman > char

### 2. Chart Component Routing
`src/lib/Chart/Chart.svelte` dispatches to layout components via Map:
- `JP.svelte`: Hardcoded 5×11 gojūon grid with null placeholders (Hiragana, Katakana)
- `Euro.svelte`: Two-row layout for bicameral alphabets (uppercase/lowercase) (Russian)
- `Bopomofo.svelte`: Custom phonetic grouping layout (Bopomofo only)
- Extend by adding new layout components + pathMap entries

### 3. Quiz Logic (`src/lib/Quiz.svelte`)
- Auto-progression via reactive `$: checkInput(state.input)`
- Scoring: `(completed - revealed) / total`
- Anti-repeat prevents same char appearing consecutively
- Reveal doesn't fail question (numeric `revealed = 1` flag)
- `options.cases`: Controls if uppercase/lowercase quizzed separately (currently hardcoded to 1)

### 4. State Management
- Global state = dark mode only (`src/lib/state.js`)
- Component state = local variables with Svelte reactivity
- No complex store patterns needed

### 5. Dark Mode
- CSS custom properties for theming
- Dual background images with opacity transition
- Preloads both backgrounds before toggle to prevent flash

## Key File Locations

**Entry Points:**
- `src/routes/+page.svelte` - Homepage (language selector)
- `src/routes/study/[lang]/+page.svelte` - Study page (quiz UI)
- `src/routes/+layout.svelte` - Root layout (header/footer)

**Core Components:**
- `src/lib/Quiz.svelte` - Main quiz engine
- `src/lib/Chart/Chart.svelte` - Layout dispatcher
- `src/lib/Info.svelte` - Character detail panel
- `src/lib/util.js` - CSV loading utility

**Configuration:**
- `vite.config.js`, `svelte.config.js` - Minimal configs
- Uses `@sveltejs/adapter-auto` for deployment

## Non-Obvious Gotchas

1. **JP Layout Hardcoded**: `JP.svelte` has explicit gojūon ordering with nulls for empty cells
2. **Two-Case System**: Russian has both cases in CSV but quiz randomly picks one (determined by `options.cases`)
3. **Answer Matching**: `.toLowerCase()` comparison against `roman` field only (no fuzzy matching)
4. **Pointer Events**: Uses `on:pointerenter/leave` with `isPrimary` check (not mouse events)
5. **No Persistence**: User progress not saved anywhere yet
6. **Static Site**: No SSR/backend, all data fetched client-side

## Adding New Languages

**See [ADDING_LANGUAGES.md](ADDING_LANGUAGES.md) for comprehensive guide.**

Key requirements when adding new scripts:
1. **Typable romanizations**: All `roman` field values must use standard keyboard characters only (no ê, ü, etc.)
2. **Standard romanization**: Use the most widely-accepted system (Pinyin, Hepburn, etc.)
3. **Culturally-appropriate layouts**: Create custom layout components that follow traditional script organization
4. **Euro.svelte reuse**: OK for European bicameral alphabets, NOT for non-European scripts
5. **Shared layout changes**: When modifying Euro/JP layouts, test ALL consumers to ensure no breaking changes

Quick steps:
1. Create `/static/langs/{langname}.csv` with appropriate schema and typable romanizations
2. Create custom `src/lib/Chart/{ScriptName}.svelte` layout (or reuse Euro/JP if appropriate)
3. Add entry to `src/routes/+page.svelte` language list
4. Import and map layout in `Chart.svelte` pathMap
5. Test all romanizations are typable and layout follows traditional organization

## Development Commands
```bash
pnpm dev      # Dev server
pnpm build    # Production build
pnpm check    # Type checking
pnpm lint     # ESLint
```

## Important Conventions
- SvelteKit uses `+page.svelte`, `+layout.svelte` naming
- Dynamic routes: `[param]` syntax
- Module aliases: `$lib/`, `$app/`
- Components = PascalCase, utilities = camelCase
- CSS: Component-scoped `<style>` + global `routes/style.css`
