import { describe, expect, it } from 'vitest';
import { getStudyData } from '#lib/server/scripts.js';
import { readyScripts } from '#lib/scripts/registry.js';
import { batchQuery, readBatch, readRounds } from './batch.js';
import { ChartSelection } from '#lib/chart/selection.svelte.js';
import { buildQuestions, currentQuestion, reveal, startPractice, submit } from './quiz.js';

const { characters } = getStudyData('hiragana');
const vowels = readBatch(
	new URLSearchParams(batchQuery(['あ', 'い', 'う', 'え', 'お'])),
	characters
);

describe('chart batches', () => {
	it('toggles individual glyphs and keeps the others selected', () => {
		const selection = new ChartSelection();
		for (const glyph of ['Α', 'α', 'Β', 'α']) selection.toggle(glyph);
		expect(selection.selected).toEqual(['Α', 'Β']);
	});

	it.each(readyScripts)('can study every chart form in $id', ({ id, cased }) => {
		const { characters } = getStudyData(id);
		const all = buildQuestions(characters, cased, 'both');
		const params = new URLSearchParams(batchQuery(all.map(({ glyph }) => glyph)));
		expect(readBatch(params, characters)).toEqual(all);
	});

	it('keeps exact case, skips foreign glyphs, and ignores duplicates', () => {
		const { characters } = getStudyData('greek');
		const params = new URLSearchParams(batchQuery(['α', 'Β', 'α', 'あ']));
		expect(readBatch(params, characters)).toEqual([
			{ glyph: 'α', roman: 'a' },
			{ glyph: 'Β', roman: 'v' }
		]);
		expect(batchQuery([])).toBe('');
	});

	it('finishes a one-character batch after one correct answer', () => {
		const state = startPractice(vowels.slice(0, 1), Math.random);
		expect(currentQuestion(submit(state, 'a', Math.random))).toBeUndefined();
	});
	it('loads the five chart vowels with their quiz answers', () => {
		expect(vowels.map(({ glyph, roman }) => [glyph, roman])).toEqual([
			['あ', 'a'],
			['い', 'i'],
			['う', 'u'],
			['え', 'e'],
			['お', 'o']
		]);
	});

	it.each([1, 3])('asks each selected vowel exactly %i times', (rounds) => {
		let state = startPractice(vowels, () => 0, rounds);
		const asked = new Map<string, number>();
		while (currentQuestion(state)) {
			const card = currentQuestion(state)!;
			asked.set(card.glyph, (asked.get(card.glyph) ?? 0) + 1);
			expect(state.score.total).toBeLessThan(vowels.length * rounds);
			expect(submit(state, 'wrong', Math.random)).toBe(state);
			state = submit(state, card.roman, Math.random);
		}
		expect([...asked.keys()].sort()).toEqual(vowels.map(({ glyph }) => glyph).sort());
		expect([...asked.values()]).toEqual(vowels.map(() => rounds));
		expect(state.score).toEqual({ correct: vowels.length * rounds, total: vowels.length * rounds });
		expect(state.practice?.retry).toEqual([]);
		expect(submit(state, 'a', Math.random)).toBe(state);
	});

	it('draws across all copies and collects each revealed glyph once for retry', () => {
		let state = startPractice(vowels, () => 0, 3);
		for (let i = 0; i < 3; i++) {
			expect(currentQuestion(state)).toBe(vowels[0]);
			state = submit(reveal(state), vowels[0].roman, () => 0);
		}
		expect(currentQuestion(state)).toBe(vowels[1]);
		expect(state.score).toEqual({ correct: 0, total: 3 });
		expect(state.practice?.retry).toEqual([vowels[0]]);
		const retry = startPractice(state.practice!.retry, Math.random);
		expect(retry.score.total).toBe(0);
		expect(submit(retry, 'a', Math.random).current).toBeUndefined();
	});

	it('continues unlimited practice over the selected cards with a running score', () => {
		const batch = vowels.slice(2, 4);
		let state = startPractice(batch, Math.random, 'unlimited');
		for (let i = 0; i < 20; i++) {
			const card = currentQuestion(state)!;
			expect(batch).toContain(card);
			state = submit(i % 2 ? reveal(state) : state, card.roman, Math.random);
		}
		expect(state.score).toEqual({ correct: 10, total: 20 });
		expect(currentQuestion(state)).toBeDefined();
	});

	it('round-trips study settings and defaults older or invalid links to one round', () => {
		for (const rounds of [1, 3, 'unlimited'] as const) {
			const params = new URLSearchParams(batchQuery(['あ'], rounds));
			expect(readRounds(params.get('rounds'), 1)).toBe(rounds);
		}
		for (const value of [
			null,
			'',
			'0',
			'-1',
			'1.5',
			'Infinity',
			'NaN',
			String(Number.MAX_SAFE_INTEGER)
		]) {
			expect(readRounds(value, 5)).toBe(1);
		}
	});
});
