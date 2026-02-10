<script>
	import { Textfield } from 'svelte-mui';
	import { pronounce, isAvailable } from './pronunciation.js';
	
	/** @type {Array<{char: string, char2?: string, roman: string, ipa?: string}>} */
	export let chars;
	export let options = { cases: 1 };
	export let language = '';
	
	let isPlaying = false;
	
	/** @param {{zi?: any, case?: number, count?: number, countRevealed?: number, revealed?: number, input?: string}} oldState */
	const newState = (oldState = {}) => {
		let zi = oldState.zi;
		let case_ = oldState.case;
		while (zi === oldState.zi && case_ === oldState.case) {
			zi = chars[Math.floor(chars.length * Math.random())];
			case_ = Math.floor(options.cases * Math.random());
		} // Loop to stop randomly choosing same character twice
		return ({
			zi,
			case: case_,
			count: (oldState.count ?? -1) + 1,
			countRevealed: (oldState.countRevealed ?? 0) + (oldState.revealed ?? 0),
			input: '',
			revealed: 0,
		});
	}
	let state = newState();
	const reveal = () => {
		state.revealed = 1;
	}
	/** @param {string} input */
	const checkInput = (input) => {
		if (input.toLowerCase() === state.zi.roman) {
			state = newState(state);
		}
	}
	$: checkInput(state.input);
	
	async function handlePronounce() {
		if (!state.zi?.roman || isPlaying) return;
		
		if (!isAvailable()) {
			console.warn('Web Speech API not available');
			return;
		}
		
		isPlaying = true;
		try {
			await pronounce(state.zi.roman, { lang: language });
		} catch (err) {
			console.warn('Pronunciation failed:', err);
		} finally {
			isPlaying = false;
		}
	}
</script>

<div class="Quiz">
	<div class="question-row">
		<div class="question" on:click={reveal}>
			{state.case ? state.zi.char2 : state.zi.char}
		</div>
		{#if state.zi?.roman && isAvailable()}
			<button 
				class="pronounce-btn" 
				on:click={handlePronounce}
				disabled={isPlaying}
				title="Listen to pronunciation"
				type="button"
			>
				<span class:playing={isPlaying}>🔊</span>
			</button>
		{/if}
	</div>
	{#if state.zi?.ipa}
		<div class="ipa" class:revealed={state.revealed}>
			/{state.zi.ipa}/
		</div>
	{/if}
	<div class="answer" class:revealed={state.revealed}>
		{state.zi.roman}
	</div>
	<Textfield bind:value={state.input} />
	<div class="count">
		{state.count - state.countRevealed} / {state.count}
	</div>
</div>

<style>
 .Quiz {
     text-align: center;
     font-size: 1.5rem;
 }
 .Quiz :global(input) {
     text-align: center !important;
     color: var(--text-color) !important;
 }
 .count {
     text-align: right;
 }
 .answer {
     opacity: 0;
     font-size: 1rem;
     margin-top: .5em;
 }
 .answer.revealed {
     opacity: 100;
 }
 .question-row {
     display: flex;
     align-items: center;
     justify-content: center;
     gap: 0.5em;
 }
 .pronounce-btn {
     background: none;
     border: none;
     cursor: pointer;
     font-size: 1.2em;
     padding: 0.2em;
     opacity: 0.7;
     transition: opacity 0.2s;
 }
 .pronounce-btn:hover:not(:disabled) {
     opacity: 1;
 }
 .pronounce-btn:disabled {
     cursor: not-allowed;
     opacity: 0.4;
 }
 .pronounce-btn span {
     display: inline-block;
     transition: transform 0.2s;
 }
 .pronounce-btn span.playing {
     animation: pulse 0.5s ease-in-out infinite;
 }
 @keyframes pulse {
     0%, 100% { transform: scale(1); }
     50% { transform: scale(1.1); }
 }
 .ipa {
     font-size: 1rem;
     color: #666;
     font-family: 'Times New Roman', Times, serif;
     margin: 0.3em 0;
     opacity: 0;
 }
 .ipa.revealed {
     opacity: 100;
 }
</style>
