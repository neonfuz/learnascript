import type { Character } from '#lib/scripts/types.js';
import { glyphMap } from '#lib/scripts/resolve.js';
import type { Question } from './quiz.js';

/** Repeated parameters keep multi-code-point glyphs and upper/lower forms distinct. */
export function batchQuery(glyphs: readonly string[]): '' | `?${string}` {
	const params = new URLSearchParams();
	for (const glyph of glyphs) params.append('glyph', glyph);
	return glyphs.length ? `?${params}` : '';
}

export function readBatch(
	params: Pick<URLSearchParams, 'getAll'>,
	characters: readonly Character[]
): Question[] {
	const byGlyph = glyphMap(characters);
	const questions: Question[] = [];
	for (const glyph of new Set(params.getAll('glyph'))) {
		const character = byGlyph.get(glyph);
		if (character) questions.push({ glyph, roman: character.roman });
	}
	return questions;
}
