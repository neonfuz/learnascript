<!--
	@component
	Shows the chart cell that's hovered, focused or pinned: the glyph, its other case in cased
	scripts, the quiz spelling and the pronunciation when available.
-->
<script lang="ts">
	import { displayGlyph } from '#lib/scripts/display.js';
	import type { Character, Script } from '#lib/scripts/types.js';

	interface Props {
		script: Script;
		sample: readonly Character[];
		/** The glyph to show, or `null` for none. */
		glyph: string | null;
		/** The glyph's character in the script's data. */
		character: Character | undefined;
	}

	let { script, sample, glyph, character }: Props = $props();

	/** The other case of the glyph, for cased scripts. */
	const otherCase = $derived.by(() => {
		if (!script.cased || !character || glyph === null) return undefined;
		return glyph === character.char ? character.lower : character.char;
	});
</script>

<div class="info" role="status">
	{#if glyph !== null && character}
		<div class="forms" lang={script.lang} dir={script.dir}>
			<span class="glyph">{displayGlyph(glyph)}</span>
			{#if otherCase}
				<span class="other">{displayGlyph(otherCase)}</span>
			{/if}
		</div>
		<div class="details">
			<span class="visually-hidden">Type in the quiz</span>
			<kbd>{character.roman}</kbd>
			{#if character.ipa}
				<span class="pronunciation">IPA /{character.ipa}/</span>
			{/if}
		</div>
	{:else}
		<span aria-hidden="true" class="sample" lang={script.lang} dir={script.dir}>
			{sample.map(({ char, lower }) => displayGlyph(lower ?? char)).join(' ')}
		</span>
		<span class="hint">Select a character to see what to type.</span>
	{/if}
</div>

<style>
	.info {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: 0.5rem 1rem;
		width: 100%;
		min-height: 6.25rem;
		padding: 0.8rem;
		color: var(--tone);
		border-radius: 1rem;
		background: var(--wash);
	}

	.forms {
		display: flex;
		align-items: baseline;
		gap: 0.25rem;
		line-height: 1.2;
	}

	.glyph {
		font-size: 3.5rem;
	}

	.other {
		font-size: 1.5rem;
	}

	.details {
		display: grid;
		gap: 0.125rem;
	}

	kbd {
		font:
			bold 1.6rem / 1.2 ui-monospace,
			monospace;
	}

	.sample {
		font-size: 2.15rem;
		font-weight: 550;
		white-space: nowrap;
	}
	.hint,
	.pronunciation {
		font-size: 0.95rem;
		font-weight: 550;
		max-width: 18ch;
	}

	@media (width >= 48rem) {
		.info {
			flex-direction: column;
			width: clamp(11rem, 20vw, 14rem);
			min-height: 13rem;
		}

		.glyph {
			font-size: 4.5rem;
		}
	}
</style>
