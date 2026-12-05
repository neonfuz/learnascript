<script lang="ts">
	import { resolve } from '$app/paths';
	import Quiz from '#lib/quiz/Quiz.svelte';
	import type { Character, Script } from '#lib/scripts/types.js';

	let {
		script,
		characters,
		practice = false
	}: {
		script: Script;
		characters: readonly Character[];
		practice?: boolean;
	} = $props();
	const title = $derived(practice ? 'Hiragana vowel practice' : `${script.name} quiz`);
</script>

<svelte:head>
	<title>{title} · Learn A Script</title>
</svelte:head>

<section class="quiz-page">
	<div class="heading">
		<h2>{title}</h2>
		<a href={resolve('/study/[id]', { id: script.id })}>{practice ? 'Back to chart' : 'Back'}</a>
		{#if practice}
			<a href={resolve('/study/[id]/quiz', { id: script.id })}>Full Hiragana quiz</a>
		{/if}
	</div>

	{#key script.id}
		<Quiz {script} {characters} {practice} />
	{/key}
</section>

<section class="instructions">
	<h3>Instructions</h3>
	<p id="quiz-instructions">
		The next character comes up as soon as your answer is right. Stuck? Press <kbd>Enter</kbd> or
		<strong>Reveal</strong> to see the answer, then type it to go on. Revealed answers don't score.
	</p>
</section>

<style>
	.quiz-page {
		width: 24rem;
	}

	.heading a + a {
		margin-inline-start: 1rem;
	}

	.heading {
		margin-bottom: 1rem;
	}

	h2 {
		margin-bottom: 0.25rem;
	}

	.instructions {
		width: 24rem;
		color: var(--muted-color);
		font-size: 0.9rem;
	}

	.instructions h3 {
		font-size: 1rem;
	}

	.instructions p {
		max-width: none;
		margin: 0;
	}

	kbd {
		padding: 0 0.3em;
		border: 1px solid color-mix(in srgb, currentColor 40%, transparent);
		border-radius: 0.25em;
		font: inherit;
		font-size: 0.9em;
	}
</style>
