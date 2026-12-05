import type { Character } from '#lib/scripts/types.js';
import { glyphMap } from '#lib/scripts/resolve.js';
import type { Question } from './quiz.js';

export type StudyRounds = number | 'unlimited';

/** Keep the total number of questions exactly representable by a JavaScript number. */
export function maxRounds(count: number): number {
	return Math.floor(Number.MAX_SAFE_INTEGER / Math.max(count, 1));
}

export function readRounds(value: string | null, count: number): StudyRounds {
	if (value === 'unlimited') return value;
	const rounds = Number(value);
	return Number.isSafeInteger(rounds) && rounds >= 1 && rounds <= maxRounds(count) ? rounds : 1;
}

/** Repeated parameters keep multi-code-point glyphs and upper/lower forms distinct. */
export function batchQuery(glyphs: readonly string[], rounds: StudyRounds = 1): '' | `?${string}` {
	const params = new URLSearchParams();
	for (const glyph of glyphs) params.append('glyph', glyph);
	if (rounds !== 1) params.set('rounds', String(rounds));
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
