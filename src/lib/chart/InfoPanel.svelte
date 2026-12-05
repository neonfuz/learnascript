<!--
	@component
	Shows the chart cell that's hovered, focused or pinned: the glyph, its other case in cased
	scripts, and its romanization. Fixed size, so the page doesn't shift as it fills in.
-->
<script lang="ts">
	import { displayGlyph } from '#lib/scripts/display.js';
	import type { Character, Script } from '#lib/scripts/types.js';

	interface Props {
		script: Script;
		/** The glyph to show, or `null` for none. */
		glyph: string | null;
		/** The glyph's character in the script's data. */
		character: Character | undefined;
	}

	let { script, glyph, character }: Props = $props();

	/** The other case of the glyph, for cased scripts. */
	const otherCase = $derived.by(() => {
		if (!script.cased || !character || glyph === null) return undefined;
		return glyph === character.char ? character.lower : character.char;
	});
</script>

<div class="info">
	{#if glyph !== null && character}
		<span class="glyph" lang={script.lang} dir={script.dir}>{displayGlyph(glyph)}</span>
		<span class="details">
			{#if otherCase}
				<span class="other" lang={script.lang} dir={script.dir}>{displayGlyph(otherCase)}</span>
			{/if}
			<span class="roman">{character.roman}</span>
		</span>
	{:else}
		<span class="hint">Hover or tap a character</span>
	{/if}
</div>

<style>
	/* Narrow screens: a short bar, glyph beside the details. */
	.info {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 1.5rem;
		width: 100%;
		height: 6rem;
		padding: 0.5rem 1rem;
		overflow: hidden;
		border: 2px solid var(--border-color);
		border-radius: 1rem;
		background: var(--box-color);
	}

	.glyph {
		font-size: 3.5rem;
		line-height: 1.2;
	}

	.details {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.25rem;
	}

	.other {
		font-size: 1.5rem;
		line-height: 1.2;
	}

	.roman {
		font-size: 1.6rem;
		font-weight: bold;
		line-height: 1.2;
	}

	.hint {
		color: var(--muted-color);
	}

	/* Wide screens: a box beside the chart, glyph above the details. */
	@media (width >= 48rem) {
		.info {
			flex-direction: column;
			gap: 0.5rem;
			width: 11rem;
			height: 13rem;
		}

		.glyph {
			font-size: 4.5rem;
		}
	}
</style>
