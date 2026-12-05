<!--
	@component
	A script's chart, drawn from its layout: sections of rows of cells. Each glyph is a button
	that previews its character in the info panel on hover or keyboard focus and pins it on click
	or tap (see `ChartSelection`). Rows wrap when they don't fit; `grid` sections keep their columns
	aligned and are transposed when they're too wide for the chart.
-->
<script lang="ts">
	import { resolve } from '$app/paths';
	import { hiraganaVowels } from '#lib/quiz/hiragana.js';
	import { displayGlyph } from '#lib/scripts/display.js';
	import { glyphMap } from '#lib/scripts/resolve.js';
	import type { Cell, Character, Layout, Script } from '#lib/scripts/types.js';
	import type { ChartSelection } from '#lib/chart/selection.svelte.js';

	interface Props {
		script: Script;
		characters: readonly Character[];
		layout: Layout;
		selection: ChartSelection;
	}

	let { script, characters, layout, selection }: Props = $props();

	const glyphs = $derived(glyphMap(characters));

	function label(glyph: string): string {
		const roman = glyphs.get(glyph)?.roman;
		return roman ? `${displayGlyph(glyph)}, ${roman}` : displayGlyph(glyph);
	}

	function onpointerenter(event: PointerEvent, glyph: string) {
		if (event.pointerType === 'mouse' && event.isPrimary) selection.preview(glyph);
	}

	function onpointerleave(event: PointerEvent, glyph: string) {
		if (event.pointerType === 'mouse') selection.endPreview(glyph);
	}

	function onfocus(event: FocusEvent, glyph: string) {
		// Only keyboard focus previews: a mouse click also focuses the button, and the preview
		// would then outlast the hover.
		if (event.currentTarget instanceof Element && event.currentTarget.matches(':focus-visible')) {
			selection.preview(glyph);
		}
	}

	function onkeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && selection.pinned !== null) selection.pinned = null;
	}

	/** Number of columns in a grid section: its longest row. */
	function columnCount(rows: Cell[][]): number {
		return Math.max(1, ...rows.map((row) => row.length));
	}

	/**
	 * A grid's cells column by column. Each cell is placed by its row and column, so this only sets
	 * the order for Tab and screen readers: for the kana table that's the gojūon order, which reads
	 * naturally whether the grid is shown as is or transposed.
	 */
	function columnsOf(rows: Cell[][]): Cell[][] {
		return Array.from({ length: columnCount(rows) }, (_, c) => rows.map((row) => row[c] ?? null));
	}
</script>

<svelte:window {onkeydown} />

{#snippet cell(glyph: string, row?: number, column?: number)}
	<button
		type="button"
		class="cell"
		aria-label={label(glyph)}
		aria-pressed={selection.pinned === glyph}
		style:--row={row}
		style:--column={column}
		onpointerenter={(event) => onpointerenter(event, glyph)}
		onpointerleave={(event) => onpointerleave(event, glyph)}
		onfocus={(event) => onfocus(event, glyph)}
		onblur={() => selection.endPreview(glyph)}
		onclick={() => selection.togglePin(glyph)}
	>
		{displayGlyph(glyph)}
	</button>
{/snippet}

<div class="chart" lang={script.lang} dir={script.dir}>
	{#if script.id === 'hiragana'}
		<div class="practice" lang="en">
			<span>Vowels <strong lang="ja">{hiraganaVowels.map(displayGlyph).join(' ')}</strong></span>
			<a
				class="button"
				href={resolve('/study/hiragana/practice')}
				aria-label="Practice these 5 Hiragana vowels"
			>
				Practice these 5
			</a>
		</div>
	{/if}
	<!-- Not keyed: a glyph can appear more than once. -->
	{#each layout as section, index (index)}
		<div class="section" class:grid-section={section.grid}>
			{#if section.title}
				<h3 lang="en" dir="ltr">{section.title}</h3>
			{/if}

			{#if section.grid}
				<!--
					The frame is one column wide (a definite width), so the container query on it can tell
					whether every column fits at full size; the grid inside spans all the columns.
				-->
				<div
					class="grid-frame"
					style:--columns={columnCount(section.rows)}
					style:--rows={section.rows.length}
				>
					<div class="grid">
						{#each columnsOf(section.rows) as column, c (c)}
							{#each column as glyph, r (r)}
								{#if glyph !== null}
									{@render cell(glyph, r + 1, c + 1)}
								{/if}
							{/each}
						{/each}
					</div>
				</div>
			{:else}
				<div class="rows">
					{#each section.rows as row, r (r)}
						<div class="row">
							{#each row as glyph, c (c)}
								{#if glyph === null}
									<span class="cell empty"></span>
								{:else}
									{@render cell(glyph)}
								{/if}
							{/each}
						</div>
					{/each}
				</div>
			{/if}
		</div>
	{/each}
</div>

<style>
	.chart {
		--cell: 3rem;
		--cell-min: 2.75rem;
		--gap: 0.25rem;

		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1.25rem;
		width: 100%;
	}

	.practice {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: 0.5rem 1rem;
	}

	.section {
		display: flex;
		flex-direction: column;
		max-width: 100%;
	}

	.grid-section {
		width: 100%;
	}

	h3 {
		margin: 0 0 0.5rem;
		font-size: 1.1rem;
	}

	/* As wide as the longest row, centered under the title; rows start at the inline start. */
	.rows {
		display: flex;
		flex-direction: column;
		align-self: center;
		gap: var(--gap);
		max-width: 100%;
		/* A whole number of cells wide, so wrapped rows are centered too. */
		max-width: round(down, 100% + var(--gap), var(--cell) + var(--gap));
	}

	.row {
		display: flex;
		flex-wrap: wrap;
		gap: var(--gap);
	}

	.grid-frame {
		container-type: inline-size;
		width: calc(100% / var(--columns));
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(var(--columns), minmax(2rem, var(--cell)));
		grid-template-rows: repeat(var(--rows), auto);
		justify-content: center;
		gap: var(--gap);
		width: calc(100cqi * var(--columns));
	}

	.grid .cell {
		grid-row: var(--row);
		grid-column: var(--column);
		min-width: 0;
	}

	/* Columns would be narrower than a 44px cell plus its gap: swap rows and columns. */
	@container (width < 3rem) {
		.grid {
			grid-template-columns: repeat(var(--rows), minmax(2rem, var(--cell)));
			grid-template-rows: repeat(var(--columns), auto);
		}

		.grid .cell {
			grid-row: var(--column);
			grid-column: var(--row);
		}
	}

	.cell {
		display: grid;
		place-items: center;
		min-width: var(--cell-min);
		min-height: var(--cell-min);
		padding: 0.25rem;
		border: 1px solid color-mix(in srgb, var(--border-color) 45%, transparent);
		border-radius: 0.4rem;
		background: var(--button-color);
		box-shadow: none;
		color: var(--font-color);
		font-size: 1.6rem;
		font-weight: normal;
		line-height: 1.2;
		user-select: none;
		-webkit-tap-highlight-color: transparent;
	}

	.row .cell {
		width: var(--cell);
		min-height: var(--cell);
	}

	.cell:hover {
		background: var(--button-hover-color);
		text-decoration: none;
	}

	.cell[aria-pressed='true'] {
		border: 2px solid var(--accent-color);
		background: var(--highlight-color);
	}

	.cell.empty {
		border: none;
		background: none;
	}

	@media (width < 30rem) {
		.chart {
			--cell: 2.75rem;
		}
	}
</style>
