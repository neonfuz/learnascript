<script lang="ts">
	import { resolve } from '$app/paths';
	import { displayGlyph } from '#lib/scripts/display.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Learn A Script</title>
</svelte:head>

<section class="picker">
	<h2>Choose a script</h2>
	<p>Explore its character chart, then select <strong>Study</strong> to practice.</p>

	<ul class="choices" role="list">
		{#each data.choices as { id, label, lang, dir, sample } (id)}
			<li>
				<a href={resolve('/study/[id]', { id })}>
					<span class="sample" {lang} {dir} aria-hidden="true">
						{sample.map(displayGlyph).join(' ')}
					</span>
					<span class="label">{label}</span>
				</a>
			</li>
		{/each}
	</ul>

	{#if data.planned.length}
		<p class="planned"><strong>Planned</strong> · {data.planned.join(', ')}</p>
	{/if}
</section>

<style>
	.picker {
		width: 54rem;
		padding: clamp(1rem, 3vw, 2rem);
		text-align: start;
	}

	p {
		max-width: none;
	}

	.choices {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 9rem), 1fr));
		gap: 0.75rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	a {
		display: grid;
		justify-items: start;
		align-content: center;
		gap: 0.25rem;
		height: 100%;
		padding: 0.75rem 1rem;
		border: 1px solid var(--border-color);
		border-radius: 0.5rem;
		background: var(--button-color);
		text-decoration: none;
	}

	a:hover,
	a:focus-visible {
		border-color: var(--link-color);
		background: var(--button-hover-color);
	}

	.sample {
		color: var(--font-color);
		font-size: 1.75rem;
		line-height: 1.5;
	}

	.label {
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 0.15em;
	}

	.planned {
		margin: 1.25rem 0 0;
		color: var(--muted-color);
	}
</style>
