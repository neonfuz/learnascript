/*
 * Checks a script's data and chart layout before the site is built.
 *
 * Data lives in `src/lib/scripts/data/<id>.csv`, parsed with a header row, so every non-blank line
 * after the header is a character and the files can't hold comments. Columns:
 *   char   the character as written; the uppercase form in cased scripts
 *   lower  the lowercase form; present in cased scripts only
 *   roman  what the learner types in the quiz
 *   ipa    IPA without slashes; optional, kept for later and not shown
 *
 * Rules:
 *   - Every row has a non-empty `char` and `roman`.
 *   - `roman` is lowercase printable ASCII with no spaces, so it can be typed on a plain US
 *     keyboard (the quiz lowercases and trims the answer before comparing).
 *   - Cased scripts have `lower` on every row and uncased scripts on none, and `lower` differs
 *     from `char`.
 *   - No glyph (`char` or `lower`) appears in more than one row.
 *   - Every non-null layout cell is a glyph from the data, and every glyph appears in the layout
 *     exactly once.
 * Romanizations may repeat across rows (Thai has several letters per sound).
 */
import type { Character, Layout, Script } from '#lib/scripts/types.js';

/** Printable ASCII except space and uppercase letters. */
const typable = /^[!-@[-~]+$/;

/** Problems with a script's data and layout, one readable sentence each. Empty means valid. */
export function validateScript(
	script: Script,
	characters: readonly Character[],
	layout: Layout
): string[] {
	const problems: string[] = [];
	if (characters.length === 0) problems.push(`${script.id} has no characters.`);

	// Glyph -> the 1-based rows that use it.
	const rowsByGlyph = new Map<string, number[]>();

	characters.forEach((character, index) => {
		const row = index + 1;
		const where = `Row ${row}${character.char ? ` (${character.char})` : ''}`;

		if (!character.char) problems.push(`${where} has an empty char.`);

		if (!character.roman) {
			problems.push(`${where} has an empty roman.`);
		} else if (!typable.test(character.roman)) {
			problems.push(
				`${where} has roman "${character.roman}", which isn't lowercase printable ASCII without spaces.`
			);
		}

		if (script.cased) {
			if (!character.lower) problems.push(`${where} has no lower, but ${script.id} is cased.`);
			else if (character.lower === character.char)
				problems.push(`${where} has a lower that's the same as its char.`);
		} else if (character.lower !== undefined) {
			problems.push(`${where} has a lower, but ${script.id} isn't cased.`);
		}

		const glyphs = new Set([character.char, character.lower]);
		for (const glyph of glyphs) {
			if (!glyph) continue;
			const rows = rowsByGlyph.get(glyph);
			if (rows) rows.push(row);
			else rowsByGlyph.set(glyph, [row]);
		}
	});

	for (const [glyph, rows] of rowsByGlyph) {
		if (rows.length > 1) problems.push(`"${glyph}" appears in rows ${rows.join(', ')}.`);
	}

	const cellCounts = new Map<string, number>();
	for (const section of layout) {
		for (const cells of section.rows) {
			for (const cell of cells) {
				if (cell !== null) cellCounts.set(cell, (cellCounts.get(cell) ?? 0) + 1);
			}
		}
	}
	for (const [cell, count] of cellCounts) {
		if (!rowsByGlyph.has(cell)) problems.push(`The layout has "${cell}", which isn't in the data.`);
		else if (count > 1) problems.push(`"${cell}" appears ${count} times in the layout.`);
	}
	for (const glyph of rowsByGlyph.keys()) {
		if (!cellCounts.has(glyph)) problems.push(`"${glyph}" is missing from the layout.`);
	}

	return problems;
}
