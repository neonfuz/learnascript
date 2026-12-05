<script lang="ts">
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();
</script>

{@render children()}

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
		color: var(--muted-color);
		font-size: 0.875rem;
		margin-inline: auto;
		text-align: center;
	}
</style>
