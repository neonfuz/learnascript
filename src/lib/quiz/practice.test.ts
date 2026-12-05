import { describe, expect, it, vi } from 'vitest';
import { load } from '../../routes/study/hiragana/practice/+page.server.js';
import { buildQuestions, currentQuestion, reveal, startPractice, submit } from './quiz.js';

const { characters } = load();
const vowels = buildQuestions(characters, false, 'both');

describe('Hiragana vowel practice', () => {
	it('loads the five chart vowels with their quiz answers', () => {
		expect(vowels.map(({ glyph, roman }) => [glyph, roman])).toEqual([
			['あ', 'a'],
			['い', 'i'],
			['う', 'u'],
			['え', 'e'],
			['お', 'o']
		]);
	});

	it('shuffles once at the start, then visits each vowel exactly once', () => {
		const random = vi.fn(() => 0);
		let state = startPractice(vowels, random);
		expect(state.questions).not.toEqual(vowels);
		expect(random).toHaveBeenCalledTimes(4);
		for (const [i, card] of state.questions.entries()) {
			expect(currentQuestion(state)).toEqual(card);
			expect(state.score.total).toBe(i);
			expect(submit(state, 'wrong', random)).toBe(state);
			state = submit(state, card.roman, random);
		}
		expect(new Set(state.questions)).toEqual(new Set(vowels));
		expect(random).toHaveBeenCalledTimes(4);
		expect(currentQuestion(state)).toBeUndefined();
		expect(state.score).toEqual({ correct: 5, total: 5 });
		expect(state.retry).toEqual([]);
		expect(submit(state, 'a', random)).toBe(state);
	});

	it('retries only revealed characters and resets the score and retry list', () => {
		let state = startPractice(vowels, () => 0);
		const revealed = [state.questions[0], state.questions[4]];
		for (const card of state.questions) {
			if (revealed.includes(card)) state = reveal(state);
			state = submit(state, card.roman, Math.random);
		}
		expect(state.retry).toEqual(revealed);
		expect(state.score).toEqual({ correct: 3, total: 5 });
		let retry = startPractice(state.retry!, Math.random);
		expect(retry.score).toEqual({ correct: 0, total: 0 });
		expect(new Set(retry.questions)).toEqual(new Set(revealed));
		for (const card of retry.questions) retry = submit(retry, card.roman, Math.random);
		expect(retry.score).toEqual({ correct: 2, total: 2 });
		expect(currentQuestion(retry)).toBeUndefined();
		expect(retry.retry).toEqual([]);
	});
});
