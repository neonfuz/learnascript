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
		padding: 0.5rem;
		border: 2px solid var(--border-color);
		border-radius: 1rem;
		background: var(--box-color);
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

	.hint,
	.pronunciation {
		color: var(--muted-color);
	}

	@media (width >= 48rem) {
		.info {
			flex-direction: column;
			width: 11rem;
			min-height: 13rem;
		}

		.glyph {
			font-size: 4.5rem;
		}
	}
</style>
