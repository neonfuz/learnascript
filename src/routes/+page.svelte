<script lang="ts">
	import { resolve } from '$app/paths';
	import { readyScripts, scripts } from '#lib/scripts/registry.js';

	const plannedScripts = scripts.filter((script) => script.status === 'planned');
</script>

<svelte:head>
	<title>Learn A Script</title>
</svelte:head>

<section>
	<h2>Instructions</h2>
	<p>
		Learn to read a writing system with flashcards. Pick a script below to see its chart, then hover
		over or tap a character to see its romanization.
	</p>
	<p>
		When you're ready, press <strong>Study</strong> to start the quiz. Type the romanization of each
		character you're shown. If you're stuck, press <strong>Reveal</strong> to see the answer.
	</p>
	<p>The score counts the characters you answered without revealing them.</p>
</section>

<section>
	<h2>Languages</h2>
	<ul>
		{#each readyScripts as script (script.id)}
			<li><a href={resolve('/study/[id]', { id: script.id })}>{script.name}</a></li>
		{/each}
	</ul>

	{#if plannedScripts.length > 0}
		<h3>Planned</h3>
		<ul class="planned">
			{#each plannedScripts as script (script.id)}
				<li>{script.name}</li>
			{/each}
		</ul>
	{/if}
</section>

<style>
	ul {
		margin: 0 0 1em;
		padding-left: 1.5em;
		text-align: left;
	}

	ul:last-child {
		margin-bottom: 0;
	}

	li {
		margin-bottom: 0.5em;
	}

	h3 {
		margin-top: 1em;
	}

	.planned {
		color: var(--muted-color);
	}
</style>
