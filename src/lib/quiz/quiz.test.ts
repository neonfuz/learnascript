import { describe, expect, it } from 'vitest';
import type { Character } from '#lib/scripts/types.js';
import {
	buildQuestions,
	currentQuestion,
	isCaseMode,
	isCorrect,
	normalizeAnswer,
	pickIndex,
	recordAnswer,
	reveal,
	startRound,
	submit,
	type Question,
	type QuizState,
	type Random
} from './quiz.js';

/** A random source that returns `values` in turn, then repeats the last one. */
function sequence(...values: number[]): Random {
	let i = 0;
	return () => values[Math.min(i++, values.length - 1)];
}

describe('normalizeAnswer', () => {
	it('turns full-width letters into ASCII', () => {
		expect(normalizeAnswer('ｋａ')).toBe('ka');
		expect(normalizeAnswer('９＇')).toBe("9'");
	});

	it('turns typographic quotes and primes into ASCII', () => {
		expect(normalizeAnswer('9’')).toBe("9'");
		expect(normalizeAnswer('‘ʼ′')).toBe("'''");
		expect(normalizeAnswer('“”')).toBe('""');
		// NFKC alone would split ″ into two primes.
		expect(normalizeAnswer('″')).toBe('"');
	});

	it('trims and lowercases', () => {
		expect(normalizeAnswer('  KA \n')).toBe('ka');
		expect(normalizeAnswer('Ｓｈ ')).toBe('sh');
	});

	it('leaves plain answers alone', () => {
		expect(normalizeAnswer('shch')).toBe('shch');
		expect(normalizeAnswer('')).toBe('');
	});
});

describe('isCorrect', () => {
	const question: Question = { glyph: 'ض', roman: "9'" };

	it('accepts the romanization however it was typed', () => {
		expect(isCorrect("9'", question)).toBe(true);
		expect(isCorrect('9’', question)).toBe(true);
		expect(isCorrect(' ９′ ', question)).toBe(true);
	});

	it('rejects partial and wrong answers', () => {
		expect(isCorrect('9', question)).toBe(false);
		expect(isCorrect("9''", question)).toBe(false);
		expect(isCorrect('', question)).toBe(false);
	});
});

describe('isCaseMode', () => {
	it('accepts only the three modes', () => {
		expect(['upper', 'lower', 'both'].every(isCaseMode)).toBe(true);
		expect([null, undefined, '', 'Both', 1].some(isCaseMode)).toBe(false);
	});
});

describe('buildQuestions', () => {
	const greek: Character[] = [
		{ char: 'Α', lower: 'α', roman: 'a' },
		{ char: 'Β', lower: 'β', roman: 'v' }
	];

	it('asks uppercase, lowercase or both for cased scripts', () => {
		expect(buildQuestions(greek, true, 'upper')).toEqual([
			{ glyph: 'Α', roman: 'a' },
			{ glyph: 'Β', roman: 'v' }
		]);
		expect(buildQuestions(greek, true, 'lower')).toEqual([
			{ glyph: 'α', roman: 'a' },
			{ glyph: 'β', roman: 'v' }
		]);
		expect(buildQuestions(greek, true, 'both')).toEqual([
			{ glyph: 'Α', roman: 'a' },
			{ glyph: 'α', roman: 'a' },
			{ glyph: 'Β', roman: 'v' },
			{ glyph: 'β', roman: 'v' }
		]);
	});

	it('asks only char for uncased scripts, whatever the mode', () => {
		const kana: Character[] = [
			{ char: 'か', roman: 'ka' },
			{ char: 'き', roman: 'ki' }
		];
		for (const mode of ['upper', 'lower', 'both'] as const) {
			expect(buildQuestions(kana, false, mode)).toEqual([
				{ glyph: 'か', roman: 'ka' },
				{ glyph: 'き', roman: 'ki' }
			]);
		}
	});

	it('keeps different letters that share a romanization', () => {
		const thai: Character[] = [
			{ char: 'ข', roman: 'kh' },
			{ char: 'ค', roman: 'kh' }
		];
		expect(buildQuestions(thai, false, 'both')).toHaveLength(2);
	});

	it('skips rows that cannot be asked and repeated glyphs', () => {
		const messy: Character[] = [
			{ char: 'ก', roman: 'k' },
			{ char: 'อ', roman: '' },
			{ char: '', roman: 'x' },
			{ char: 'ก', roman: 'k' },
			{ char: 'ข', roman: 'kh' }
		];
		expect(buildQuestions(messy, false, 'both')).toEqual([
			{ glyph: 'ก', roman: 'k' },
			{ glyph: 'ข', roman: 'kh' }
		]);
	});

	it('skips missing lowercase forms', () => {
		const partial: Character[] = [{ char: 'Α', roman: 'a' }];
		expect(buildQuestions(partial, true, 'lower')).toEqual([]);
		expect(buildQuestions(partial, true, 'both')).toEqual([{ glyph: 'Α', roman: 'a' }]);
	});
});

describe('pickIndex', () => {
	it('maps the random number onto the indices', () => {
		expect(pickIndex(4, undefined, () => 0)).toBe(0);
		expect(pickIndex(4, undefined, () => 0.5)).toBe(2);
		expect(pickIndex(4, undefined, () => 0.99)).toBe(3);
		expect(pickIndex(4, undefined, () => 1)).toBe(3);
	});

	it('never picks the previous index when there is a choice', () => {
		for (let previous = 0; previous < 4; previous++) {
			for (const r of [0, 0.2, 0.4, 0.6, 0.8, 0.999, 1]) {
				const index = pickIndex(4, previous, () => r);
				expect(index).not.toBe(previous);
				expect(index).toBeGreaterThanOrEqual(0);
				expect(index).toBeLessThan(4);
			}
		}
	});

	it('reaches every other index', () => {
		const picked = new Set([0, 0.34, 0.67].map((r) => pickIndex(4, 1, () => r)));
		expect(picked).toEqual(new Set([0, 2, 3]));
	});

	it('repeats the only question', () => {
		expect(pickIndex(1, 0, () => 0.5)).toBe(0);
	});

	it('throws when there is nothing to pick', () => {
		expect(() => pickIndex(0, undefined, Math.random)).toThrow(RangeError);
	});
});

describe('recordAnswer', () => {
	it('counts only unrevealed answers as correct', () => {
		let score = { correct: 0, total: 0 };
		score = recordAnswer(score, false);
		score = recordAnswer(score, true);
		score = recordAnswer(score, false);
		expect(score).toEqual({ correct: 2, total: 3 });
	});
});

describe('a round', () => {
	const questions: Question[] = [
		{ glyph: 'か', roman: 'ka' },
		{ glyph: 'き', roman: 'ki' },
		{ glyph: 'く', roman: 'ku' }
	];

	it('starts with a random question and no score', () => {
		const state = startRound(questions, () => 0.5);
		expect(currentQuestion(state)).toEqual({ glyph: 'き', roman: 'ki' });
		expect(state.revealed).toBe(false);
		expect(state.score).toEqual({ correct: 0, total: 0 });
	});

	it('has no question when there is nothing to ask', () => {
		const state = startRound([], Math.random);
		expect(currentQuestion(state)).toBeUndefined();
		expect(reveal(state)).toBe(state);
		expect(submit(state, '', Math.random)).toBe(state);
	});

	it('waits until the answer is complete', () => {
		const state = startRound(questions, () => 0);
		expect(submit(state, 'k', () => 0)).toBe(state);
		expect(submit(state, 'ki', () => 0)).toBe(state);
	});

	it('scores a correct answer and moves on to a different question', () => {
		const random = sequence(0, 0);
		let state: QuizState = startRound(questions, random);
		expect(currentQuestion(state)?.glyph).toBe('か');
		state = submit(state, 'KA', random);
		expect(currentQuestion(state)?.glyph).toBe('き');
		expect(state.score).toEqual({ correct: 1, total: 1 });
	});

	it('does not count a revealed question as correct', () => {
		let state = startRound(questions, () => 0);
		state = reveal(state);
		expect(state.revealed).toBe(true);
		state = submit(state, 'ka', () => 0);
		expect(state.revealed).toBe(false);
		expect(state.score).toEqual({ correct: 0, total: 1 });
	});

	it('never asks the same question twice in a row', () => {
		let state = startRound(questions, Math.random);
		for (let i = 0; i < 100; i++) {
			const before = currentQuestion(state);
			state = submit(state, before?.roman ?? '', Math.random);
			expect(currentQuestion(state)).not.toBe(before);
		}
		expect(state.score.total).toBe(100);
	});
});
