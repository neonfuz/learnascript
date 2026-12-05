import type { Character, Layout, Script } from '#lib/scripts/types.js';

/** The script's chart layout, or the default arrangement when it doesn't define one. */
export function resolveLayout(script: Script, characters: readonly Character[]): Layout {
	if (script.layout) return script.layout;
	if (script.cased) {
		// Two sections rather than two rows, so the cases stay visibly apart when the rows wrap.
		return [
			{ rows: [characters.map((c) => c.char)] },
			{ rows: [characters.map((c) => c.lower ?? null)] }
		];
	}
	return [{ rows: [characters.map((c) => c.char)] }];
}

/**
 * Maps every glyph in the data to its character: each `char`, plus each `lower` in cased
 * scripts. If two rows share a glyph, the first one wins.
 */
export function glyphMap(characters: readonly Character[]): Map<string, Character> {
	const map = new Map<string, Character>();
	for (const character of characters) {
		for (const glyph of [character.char, character.lower]) {
			if (glyph !== undefined && !map.has(glyph)) map.set(glyph, character);
		}
	}
	return map;
}
