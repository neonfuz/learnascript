<script lang="ts">
	import QuizPage from '#lib/quiz/QuizPage.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<QuizPage script={data.script} characters={data.characters} practice />
