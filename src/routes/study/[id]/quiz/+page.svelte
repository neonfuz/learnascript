<script lang="ts">
	import { resolve } from '$app/paths';
	import Quiz from '#lib/quiz/Quiz.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{data.script.name} quiz · Learn A Script</title>
</svelte:head>

<section class="quiz-page">
	<div class="heading">
		<h2>{data.script.name} quiz</h2>
		<a href={resolve('/study/[id]', { id: data.script.id })}>Back</a>
	</div>

	{#key data.script.id}
		<Quiz script={data.script} characters={data.characters} />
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
