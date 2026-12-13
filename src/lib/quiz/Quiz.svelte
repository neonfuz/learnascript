<!--
	@component
	Flashcard quiz: shows random characters of `script` and waits for their romanization.
	Key it by script id so moving to another script starts a new instance. The answer field is
	described by the element with id `quiz-instructions`, which the page provides.
-->
<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { playPronunciation } from '#lib/audio/pronunciation.js';
	import { displayGlyph } from '#lib/scripts/display.js';
	import type { Character, Script } from '#lib/scripts/types.js';
	import {
		buildQuestions,
		currentQuestion,
		defaultCaseMode,
		reveal,
		startRound,
		startPractice,
		submit,
		type CaseMode,
		type Question,
		type QuizState
	} from './quiz.js';
	import type { StudyRounds } from './batch.js';
	import { loadCaseMode, saveCaseMode } from './storage.js';

	interface Props {
		script: Script;
		characters: readonly Character[];
		batch: readonly Question[];
		rounds: StudyRounds;
	}

	let { script, characters, batch, rounds }: Props = $props();

	const practice = $derived(batch.length > 0);

	const caseOptions: { mode: CaseMode; label: string }[] = [
		{ mode: 'upper', label: 'Uppercase' },
		{ mode: 'lower', label: 'Lowercase' },
		{ mode: 'both', label: 'Both' }
	];

	let caseMode = $state<CaseMode>(defaultCaseMode);
	/** Undefined until mounted: questions are random, so they're only picked in the browser. */
	let quiz = $state.raw<QuizState>();
	/** The last question answered without revealing it, for the "Correct" message. */
	let lastCorrect = $state.raw<Question>();
	/**
	 * The answer field. The field itself holds what's been typed, not component state: clearing a
	 * `value={answer}` attribute misses a one-keystroke answer (it goes '' → 'a' → '' in one event,
	 * so nothing looks changed), and `bind:value` can write the old text back after a correct answer.
	 */
	let input = $state<HTMLInputElement>();

	let result = $state<HTMLHeadingElement>();
	const question = $derived(quiz && currentQuestion(quiz));

	function newRound(retry?: readonly Question[]) {
		quiz = practice
			? startPractice(retry ?? batch, Math.random, retry ? 1 : rounds)
			: startRound(buildQuestions(characters, script.cased, caseMode), Math.random);
		if (input) input.value = '';
		lastCorrect = undefined;
	}

	function beginRound(questions?: readonly Question[]) {
		newRound(questions);
		void tick().then(() => input?.focus());
	}

	onMount(() => {
		if (script.cased && !practice) caseMode = loadCaseMode(script.id);
		beginRound();
	});

	function check() {
		if (!quiz || !input) return;
		const answered = quiz;
		quiz = submit(answered, input.value, Math.random);
		if (quiz === answered) return;
		const completed = currentQuestion(answered);
		playPronunciation(script.id, completed?.roman);
		lastCorrect = answered.revealed ? undefined : completed;
		input.value = '';
		if (quiz.current === undefined) void tick().then(() => result?.focus());
		else input.focus();
	}

	function showAnswer() {
		if (quiz && !quiz.revealed && question) {
			playPronunciation(script.id, question.roman);
			quiz = reveal(quiz);
		}
		input?.focus();
	}

	function oninput(event: Event) {
		// Wait for an input method (such as a CJK keyboard) to finish composing.
		if (!(event instanceof InputEvent && event.isComposing)) check();
	}

	function onkeydown(event: KeyboardEvent) {
		// Enter can't be part of a romanization, so it reveals. Ignore the Enter that commits an
		// input method's text (Safari reports it with keyCode 229 rather than isComposing).
		if (event.key !== 'Enter' || event.isComposing || event.keyCode === 229) return;
		event.preventDefault();
		showAnswer();
	}

	function changeCaseMode(mode: CaseMode) {
		caseMode = mode;
		saveCaseMode(script.id, mode);
		newRound();
	}
</script>

<div class="quiz sheet">
	{#if script.cased && !practice}
		<fieldset class="case">
			<legend>Letters</legend>
			<div class="case-options">
				{#each caseOptions as { mode, label } (mode)}
					<label>
						<input
							type="radio"
							name="case-mode"
							value={mode}
							checked={caseMode === mode}
							onchange={() => changeCaseMode(mode)}
						/>
						{label}
					</label>
				{/each}
			</div>
		</fieldset>
	{/if}

	{#if quiz?.practice?.retry && !question && quiz.score.total}
		<h2 bind:this={result} tabindex="-1" aria-describedby="practice-score">Practice complete</h2>
		<p id="practice-score">{quiz.score.correct} of {quiz.score.total} correct without revealing.</p>
		{#if quiz.practice.retry.length}
			<p>
				Revealed <strong lang={script.lang} dir={script.dir}>
					{quiz.practice.retry.map(({ glyph }) => displayGlyph(glyph)).join(' ')}
				</strong>
			</p>
			<button type="button" onclick={() => beginRound(quiz?.practice?.retry)}>
				Retry revealed characters
			</button>
		{/if}
		<button class="primary" type="button" onclick={() => beginRound()}>
			Practice selection again
		</button>
	{:else if quiz && !question}
		<p class="empty">There are no characters to quiz yet.</p>
	{:else}
		{#if quiz?.practice}
			<p>Character {quiz.score.total + 1} of {quiz.practice.total}</p>
		{:else if practice && rounds === 'unlimited'}
			<p>Unlimited practice</p>
		{/if}
		<p
			class="question"
			aria-live={practice ? 'polite' : undefined}
			aria-atomic={practice || undefined}
		>
			<span class="visually-hidden">Character:</span>
			<span class="glyph" lang={script.lang} dir={script.dir}>
				{question ? displayGlyph(question.glyph) : ''}
			</span>
		</p>

		<label class="answer-label" for="quiz-answer">Type its romanization</label>
		<input
			bind:this={input}
			id="quiz-answer"
			class="answer"
			type="text"
			{oninput}
			oncompositionend={check}
			{onkeydown}
			autocomplete="off"
			autocapitalize="off"
			autocorrect="off"
			spellcheck="false"
			aria-describedby="quiz-instructions"
		/>

		<div class="feedback" aria-live="polite">
			{#if quiz?.revealed && question}
				<p class="revealed">
					Answer: <strong>{question.roman}</strong>
				</p>
			{:else if lastCorrect}
				<p class="correct">
					Correct: <span lang={script.lang} dir={script.dir}>
						{displayGlyph(lastCorrect.glyph)}
					</span>
					is <strong>{lastCorrect.roman}</strong>
				</p>
			{/if}
		</div>

		<div class="controls">
			<button
				class="primary"
				type="button"
				onclick={showAnswer}
				disabled={!question || quiz?.revealed}
			>
				Reveal
			</button>
			<p class="score">
				Score
				<span class="score-value" aria-hidden="true">
					{quiz?.score.correct ?? 0} / {quiz?.score.total ?? 0}
				</span>
				<span class="visually-hidden">
					{quiz?.score.correct ?? 0} correct out of {quiz?.score.total ?? 0}
				</span>
			</p>
		</div>
	{/if}
</div>

<style>
	.quiz {
		padding: clamp(0.85rem, 3vw, 1.5rem);

		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.75rem;
	}

	p {
		margin: 0;
		max-width: none;
		text-align: center;
	}

	.case {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		margin: 0;
		padding: 0;
		border: none;
	}

	.case legend {
		float: left;
		padding: 0;
		font-weight: bold;
	}

	.case-options {
		display: flex;
		border-radius: 0.4em;
		border: 1px solid var(--rule);
		max-width: 100%;
		font-size: clamp(0.75rem, 3.5vw, 0.9rem);
		flex-wrap: wrap;
		justify-content: center;
		overflow: hidden;
	}

	.case-options label {
		display: flex;
		align-items: center;
		gap: 0.3em;
		padding: 0.35em 0.6em;
		cursor: pointer;
	}

	.case-options label + label {
		border-left: 1px solid color-mix(in srgb, currentColor 25%, transparent);
	}

	.case-options label:has(input:checked) {
		background: var(--wash);
		color: var(--tone);
		font-weight: bold;
	}

	.case-options input {
		margin: 0;
		accent-color: var(--tone);
	}

	.question {
		/* Keep the card from jumping between short and tall glyphs, or before the first one. */
		display: flex;
		align-items: center;
		justify-content: center;
		width: 100%;
		border-radius: 0.9rem;
		color: var(--tone);
		background: var(--wash);
		margin-bottom: 0.5rem;
		height: 1.45em;
		font-size: clamp(6rem, 35vw, 9rem);
		line-height: 1;
	}

	.answer-label {
		font-weight: bold;
	}

	input.answer {
		width: 100%;
		font-size: 1.5rem;
		text-align: center;
	}
	.feedback {
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 2rem;
	}

	.revealed {
		font-size: 1.3rem;
	}

	.correct {
		color: var(--success-color);
		font-weight: 550;
	}

	.controls {
		width: 100%;
		border-top: 1px solid var(--rule);
		padding-top: 1rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
	}

	button:disabled {
		cursor: default;
		opacity: 0.5;
		text-decoration: none;
	}

	.score {
		color: var(--caption);
	}

	.score-value {
		color: var(--ink);
		margin-left: 0.4rem;
		font-weight: bold;
		font-variant-numeric: tabular-nums;
	}

	.empty {
		margin: 2rem 0;
	}
</style>
