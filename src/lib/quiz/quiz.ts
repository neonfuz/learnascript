// Quiz logic, kept free of Svelte so it can be unit tested.
import type { Character } from '#lib/scripts/types.js';

/** Which forms of a cased script's letters the quiz asks. Uncased scripts always ask `char`. */
export type CaseMode = 'upper' | 'lower' | 'both';

export const caseModes: readonly CaseMode[] = ['upper', 'lower', 'both'];

export const defaultCaseMode: CaseMode = 'both';

export function isCaseMode(value: unknown): value is CaseMode {
	return typeof value === 'string' && (caseModes as readonly string[]).includes(value);
}

/** A source of random numbers in [0, 1), like `Math.random`. */
export type Random = () => number;

/** One flashcard: a glyph to show and the romanization that answers it. */
export interface Question {
	glyph: string;
	roman: string;
}

const typographicQuotes: Record<string, string> = {
	'’': "'",
	'‘': "'",
	ʼ: "'",
	'′': "'",
	'“': '"',
	'”': '"',
	'″': '"'
};
const typographicQuote = /[’‘ʼ′“”″]/gu;

function asciiQuotes(text: string): string {
	return text.replace(typographicQuote, (quote) => typographicQuotes[quote] ?? quote);
}

/**
 * Turns what the learner typed into the form `roman` is written in: NFKC (full-width "ｋａ" from
 * a CJK keyboard becomes "ka"), typographic quotes and primes to ASCII (iOS smart punctuation
 * turns `9'` into `9’`), then trimmed and lowercased.
 */
export function normalizeAnswer(input: string): string {
	// Quotes are mapped on both sides of NFKC: NFKC splits ″ into two primes (′′), so it must be
	// mapped first, and NFKC itself can produce ʼ (from ŉ), so it's mapped again afterwards.
	return asciiQuotes(asciiQuotes(input).normalize('NFKC')).trim().toLowerCase();
}

export function isCorrect(input: string, question: Question): boolean {
	return normalizeAnswer(input) === question.roman;
}

/**
 * The questions for a round. For cased scripts, `upper` asks `char`, `lower` asks `lower`, and
 * `both` asks both forms of every character; `mode` is ignored for uncased scripts.
 *
 * Rows without a glyph or a romanization can't be asked and are skipped, and a glyph is asked
 * only once even if the data repeats it (the first row wins).
 */
export function buildQuestions(
	characters: readonly Character[],
	cased: boolean,
	mode: CaseMode
): Question[] {
	const askUpper = !cased || mode !== 'lower';
	const askLower = cased && mode !== 'upper';
	const questions: Question[] = [];
	const seen = new Set<string>();

	const add = (glyph: string | undefined, roman: string) => {
		if (!glyph || !roman || seen.has(glyph)) return;
		seen.add(glyph);
		questions.push({ glyph, roman });
	};

	for (const { char, lower, roman } of characters) {
		if (askUpper) add(char, roman);
		if (askLower) add(lower, roman);
	}
	return questions;
}

/**
 * Picks a random index in `[0, count)`, never `previous` when there's more than one choice.
 * Uses exactly one call to `random`.
 */
export function pickIndex(count: number, previous: number | undefined, random: Random): number {
	if (!Number.isInteger(count) || count < 1) throw new RangeError('There is nothing to pick from.');
	const avoid = count > 1 && previous !== undefined && previous >= 0 && previous < count;
	const choices = avoid ? count - 1 : count;
	// Clamp so a random source that returns exactly 1 can't overshoot.
	const index = Math.min(Math.floor(random() * choices), choices - 1);
	return avoid && index >= previous ? index + 1 : index;
}

export interface Score {
	/** Answers given without revealing them first. */
	correct: number;
	/** All answers, revealed or not. */
	total: number;
}

export const emptyScore: Score = { correct: 0, total: 0 };

export function recordAnswer(score: Score, revealed: boolean): Score {
	return { correct: score.correct + (revealed ? 0 : 1), total: score.total + 1 };
}

/** A round in progress. Treat it as immutable: the functions below return new states. */
export interface QuizState {
	questions: readonly Question[];
	/** Index of the question being asked, or `undefined` if there are no questions. */
	current: number | undefined;
	/** Whether the current question's answer has been revealed. */
	revealed: boolean;
	score: Score;
	/** Present in a finite practice round. Collects revealed cards for a retry. */
	retry?: readonly Question[];
}

export function currentQuestion(state: QuizState): Question | undefined {
	return state.current === undefined ? undefined : state.questions[state.current];
}

/** A fresh round over `questions`, with a zero score and a random first question. */
export function startRound(questions: readonly Question[], random: Random): QuizState {
	return {
		questions,
		current: questions.length > 0 ? pickIndex(questions.length, undefined, random) : undefined,
		revealed: false,
		score: emptyScore
	};
}

/** Shuffles a copy once. A practice round then visits its cards in order. */
export function startPractice(questions: readonly Question[], random: Random): QuizState {
	const deck = [...questions];
	for (let end = deck.length - 1; end > 0; end--) {
		const index = pickIndex(end + 1, undefined, random);
		[deck[index], deck[end]] = [deck[end], deck[index]];
	}
	return {
		questions: deck,
		current: deck.length ? 0 : undefined,
		revealed: false,
		score: emptyScore,
		retry: []
	};
}

export function reveal(state: QuizState): QuizState {
	return state.current === undefined || state.revealed ? state : { ...state, revealed: true };
}

/**
 * Checks what the learner has typed so far. If it answers the current question, scores it and
 * advances the round; otherwise returns `state` unchanged.
 */
export function submit(state: QuizState, input: string, random: Random): QuizState {
	const question = currentQuestion(state);
	if (!question || !isCorrect(input, question)) return state;
	const score = recordAnswer(state.score, state.revealed);
	if (state.retry) {
		return {
			...state,
			current: score.total < state.questions.length ? score.total : undefined,
			revealed: false,
			score,
			retry: state.revealed ? [...state.retry, question] : state.retry
		};
	}
	return {
		questions: state.questions,
		current: pickIndex(state.questions.length, state.current, random),
		revealed: false,
		score
	};
}
