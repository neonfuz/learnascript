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
		<a href={resolve('/study/[id]', { id: data.script.id })}>Back to the chart</a>
	</div>

	{#key data.script.id}
		<Quiz script={data.script} characters={data.characters} />
	{/key}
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
</style>
