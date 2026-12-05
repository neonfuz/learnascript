<script lang="ts">
	import { onMount } from 'svelte';
	import { snapshot } from '$app/navigation';
	import { page } from '$app/state';
	import { batchQuery, readBatch } from '#lib/quiz/batch.js';
	import { resolve } from '$app/paths';
	import Chart from '#lib/chart/Chart.svelte';
	import InfoPanel from '#lib/chart/InfoPanel.svelte';
	import { ChartSelection } from '#lib/chart/selection.svelte.js';
	import { glyphMap } from '#lib/scripts/resolve.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let mounted = $state(false);
	onMount(() => {
		mounted = true;
	});

	const selection = $derived(
		new ChartSelection(
			mounted ? readBatch(page.url.searchParams, data.characters).map(({ glyph }) => glyph) : []
		)
	);
	const glyphs = $derived(glyphMap(data.characters));
	const count = $derived(selection.selected.length);
	const query = $derived(batchQuery(selection.selected));

	snapshot({
		capture: () => [...selection.selected],
		restore: (glyphs: string[]) => {
			selection.selected = glyphs;
		}
	});
</script>

<svelte:head>
	<title>{data.script.name} · Learn A Script</title>
</svelte:head>

<section class="study">
	<h2>{data.script.name}</h2>
	{#if data.script.id === 'arabic'}
		<p class="typing-note">
			Some Arabic sounds use numbers in this quiz. Type <kbd>7</kbd> for
			<bdi lang="ar" dir="rtl">ح</bdi> and <kbd>9'</kbd> (9 then an apostrophe) for
			<bdi lang="ar" dir="rtl">ض</bdi>.
		</p>
	{/if}
	<p class="batch-hint">Select characters for a practice round, or study the whole script.</p>
	<div class="batch-controls">
		<a
			class="button primary study-link"
			href={resolve(`/study/[id]/quiz${query}`, { id: data.script.id })}
		>
			{count ? `Study selected (${count})` : 'Study full script'}
		</a>
		{#if count}
			<button type="button" onclick={() => (selection.selected = [])}>Clear selection</button>
		{/if}
	</div>

	<div class="explorer">
		<div class="panel">
			<InfoPanel
				script={data.script}
				glyph={selection.shown}
				character={selection.shown === null ? undefined : glyphs.get(selection.shown)}
			/>
		</div>
		<div class="chart-area">
			<Chart script={data.script} characters={data.characters} layout={data.layout} {selection} />
		</div>
	</div>
</section>

<style>
	.study {
		width: calc(100% - 2rem);
		max-width: 60rem;
	}

	h2 {
		margin-bottom: 0.75rem;
	}

	.typing-note {
		margin-inline: auto;
		text-align: center;
	}

	.typing-note kbd {
		font:
			bold 1em ui-monospace,
			monospace;
	}

	.batch-hint {
		max-width: none;
		text-align: center;
	}

	.batch-controls {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		justify-content: center;
		margin-bottom: 1.25rem;
	}

	.study-link {
		padding: 0.5em 2em;
	}

	/* Narrow screens: the info panel above the chart, kept in view while scrolling it. */
	.explorer {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.panel {
		position: sticky;
		top: 0.5rem;
		z-index: 1;
	}

	.chart-area {
		min-width: 0;
	}

	/* Wide screens: the info panel beside the chart. */
	@media (width >= 48rem) {
		.explorer {
			flex-direction: row;
			align-items: flex-start;
		}

		.panel {
			top: 1rem;
			flex: none;
		}

		.chart-area {
			flex: 1 1 0;
		}
	}
</style>
