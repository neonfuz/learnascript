<script lang="ts">
	import { onMount } from 'svelte';
	import { snapshot } from '$app/navigation';
	import { page } from '$app/state';
	import { maxRounds, readBatch, readRounds } from '#lib/quiz/batch.js';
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
	const initialRounds = $derived(
		mounted ? readRounds(page.url.searchParams.get('rounds'), count) : 1
	);
	let rounds = $derived<number | undefined>(initialRounds === 'unlimited' ? 1 : initialRounds);
	let unlimited = $derived(initialRounds === 'unlimited');

	snapshot({
		id: 'batch-settings',
		capture: () => ({ glyphs: [...selection.selected], rounds, unlimited }),
		restore: (saved: { glyphs: string[]; rounds?: number; unlimited: boolean }) => {
			selection.selected = saved.glyphs;
			rounds = saved.rounds;
			unlimited = saved.unlimited;
		}
	});
</script>

<svelte:head>
	<title>{data.script.name} · Learn A Script</title>
</svelte:head>

<section class="study">
	<a class="back" href={resolve('/')}>← All scripts</a>
	<h1 class="page-title"><span>{data.script.name.split(' (')[0]}</span> chart</h1>
	{#if data.script.id === 'arabic'}
		<p class="typing-note">
			Some Arabic sounds use numbers in this quiz. Type <kbd>7</kbd> for
			<bdi lang="ar" dir="rtl">ح</bdi> and <kbd>9'</kbd> (9 then an apostrophe) for
			<bdi lang="ar" dir="rtl">ض</bdi>.
		</p>
	{/if}
	<p class="batch-hint">Select characters for a practice round, or study the whole script.</p>
	<div class="batch-controls">
		{#if count}
			<form method="GET" action={resolve('/study/[id]/quiz', { id: data.script.id })}>
				{#each selection.selected as glyph (glyph)}
					<input type="hidden" name="glyph" value={glyph} />
				{/each}
				<label>
					Study rounds <input
						type="number"
						name="rounds"
						inputmode="numeric"
						min="1"
						max={maxRounds(count)}
						step="1"
						required
						disabled={unlimited}
						bind:value={rounds}
					/>
				</label>
				<label>
					<input type="checkbox" name="rounds" value="unlimited" bind:checked={unlimited} /> Unlimited
				</label>
				<button type="submit" class="primary study-link">Study selected ({count})</button>
			</form>
			<button type="button" onclick={() => (selection.selected = [])}>Clear selection</button>
		{:else}
			<a
				class="button primary study-link"
				href={resolve('/study/[id]/quiz', { id: data.script.id })}
			>
				Study full script
			</a>
		{/if}
	</div>

	<div class="explorer sheet">
		<div class="panel">
			<InfoPanel
				script={data.script}
				sample={data.characters.slice(0, 3)}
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
		max-width: 64rem;
		margin: 1.4rem auto;
	}

	h1 {
		margin: 1rem 0 1.4rem;
	}
	.batch-hint {
		color: var(--caption);
	}
	.typing-note {
		background: var(--wash);
		color: var(--tone);
		border-radius: 0.8rem;
		font-size: 0.94rem;
		max-width: 60ch;
		padding: 0.7rem 1rem;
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

	.batch-controls,
	form {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		justify-content: center;
		align-items: center;
	}

	.batch-controls {
		margin-bottom: 1.65rem;
		min-height: 3rem;
	}

	input[type='number'] {
		width: 5em;
		padding: 0.3em;
		font: inherit;
	}

	.study-link {
		padding-inline: 1.6rem;
	}

	/* Narrow screens: the info panel above the chart, kept in view while scrolling it. */
	.explorer {
		display: flex;
		flex-direction: column;
		gap: clamp(0.75rem, 2vw, 2rem);
		padding: clamp(0.5rem, 2.5vw, 2rem);
	}

	.panel {
		position: sticky;
		top: 0.5rem;
		z-index: 1;
	}

	.chart-area {
		container-type: inline-size;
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
