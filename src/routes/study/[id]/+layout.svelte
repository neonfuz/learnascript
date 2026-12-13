<script lang="ts">
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();
</script>

<div data-script={data.script.id}>{@render children()}</div>

{#if data.script.id === 'hiragana' || data.script.id === 'katakana'}
	<p class="audio-credit">
		Kana audio by <a href="https://commons.wikimedia.org/wiki/User:Fukujinzuke">Fukujinzuke</a>
		for Lingua Libre, licensed under
		<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Recordings trimmed,
		volume-adjusted and converted to MP3.
	</p>
{/if}

<style>
	.audio-credit {
		color: var(--caption);
		font-size: 0.875rem;
		margin: 2rem auto;
		max-width: 60ch;
		text-align: center;
	}
</style>
