<script lang="ts">
	import { resolve } from '$app/paths';
	import Quiz from '#lib/quiz/Quiz.svelte';
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { batchQuery, readBatch, readRounds } from '#lib/quiz/batch.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let mounted = $state(false);
	onMount(() => {
		mounted = true;
	});
	const batch = $derived(mounted ? readBatch(page.url.searchParams, data.characters) : []);
	const rounds = $derived(
		mounted ? readRounds(page.url.searchParams.get('rounds'), batch.length) : 1
	);
	const query = $derived(
		batchQuery(
			batch.map(({ glyph }) => glyph),
			rounds
		)
	);
	const title = $derived(`${data.script.name} ${batch.length ? 'practice' : 'quiz'}`);
</script>

<svelte:head>
	<title>{title} · Learn A Script</title>
</svelte:head>

<section class="quiz-page">
	<div class="heading">
		<a class="back" href={resolve(`/study/[id]${query}`, { id: data.script.id })}>
			← {batch.length ? 'Edit selection' : 'Back to chart'}
		</a>
		{#if batch.length}
			<a class="back" href={resolve('/study/[id]/quiz', { id: data.script.id })}>Full quiz →</a>
		{/if}
	</div>
	<h1 class="page-title">
		<span>{data.script.name.split(' (')[0]}</span>
		{batch.length ? 'practice' : 'quiz'}
	</h1>
	{#key data.script.id + query}
		<Quiz script={data.script} characters={data.characters} {batch} {rounds} />
	{/key}
</section>

<section class="instructions">
	<h2>Instructions</h2>
	<p id="quiz-instructions">
		The next character comes up as soon as your answer is right. Stuck? Press <kbd>Enter</kbd> or
		<strong>Reveal</strong> to see the answer, then type it to go on. Revealed answers don't score.
	</p>
</section>

<style>
	.quiz-page,
	.instructions {
		width: min(100%, 30rem);
		margin: 1.4rem auto;
	}
	.heading {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		flex-wrap: wrap;
		margin-bottom: 1rem;
	}
	h1 {
		margin-bottom: 1.5rem;
	}
	.instructions {
		color: var(--caption);
		font-size: 0.925rem;
		line-height: 1.6;
	}
	.instructions h2 {
		font-size: 1rem;
		color: var(--ink);
	}
	.instructions p {
		max-width: none;
		text-align: center;
	}
	kbd {
		padding: 0 0.3em;
		border: 1px solid color-mix(in srgb, currentColor 40%, transparent);
		border-radius: 0.25em;
		font: inherit;
		font-size: 0.9em;
	}
</style>
