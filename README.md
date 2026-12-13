# Learn-A-Script

Flashcards for learning writing systems, live at [learnascript.xyz](https://learnascript.xyz). Pick a script and browse its chart; hover over or tap a character to see its romanization. Then take the quiz: type the romanization of each character you're shown.

Scripts: Arabic, Armenian, Bopomofo, Cyrillic (Russian), Devanagari (Hindi), Georgian, Greek, Hangul, Hebrew, Hiragana, Katakana and Thai.

## Development

You need Node 22.17 or later and pnpm.

```bash
pnpm install
pnpm dev      # local dev server
pnpm test     # unit tests, including checks on every script's data
pnpm build    # static site in build/
```

Each script's characters are in `src/lib/scripts/data/<id>.csv`. The scripts are listed in `src/lib/scripts/registry.ts`, and their chart arrangements are in `src/lib/scripts/layouts.ts`. See [CLAUDE.md](CLAUDE.md) for how the pieces fit together.

The site is built with SvelteKit as a fully static site, and Netlify deploys it.

## Links

- [repo](https://github.com/neonfuz/learnascript)
- [live deploy](https://app.netlify.com/sites/lucid-einstein-96c094)

## Documentation

- [svelte](https://svelte.dev/docs/svelte)
- [svelte kit](https://svelte.dev/docs/kit)
