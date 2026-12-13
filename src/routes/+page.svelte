<script lang="ts">
	import { resolve } from '$app/paths';
	import { displayGlyph } from '#lib/scripts/display.js';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Learn A Script</title>
	<meta
		name="description"
		content="Explore writing systems with interactive character charts and practice reading them with flashcard quizzes."
	/>
</svelte:head>

<div class="hero">
	<svg
		class="sketch left"
		viewBox="0 0 160 130"
		aria-hidden="true"
		stroke="currentColor"
		stroke-width="2.6"
		stroke-linecap="round"
		stroke-linejoin="round"
		fill="none"
	>
		<g transform="rotate(-14 80 65)">
			<rect x="49" y="25" width="76" height="91" rx="10" fill="currentColor" />
			<rect x="45" y="20" width="76" height="91" rx="10" fill="#ffbda4" />
			<path
				d="M60 52q18 3 41-3M80 35q-9 33 1 55M94 56C89 78 64 97 60 81S91 52 102 69Q111 85 91 94"
				stroke="#202435"
				stroke-width="5"
			/>
		</g><path
			d="M22 50l-12-4m16-7L12 28m23 4-6-12M131 87q1 12 12 13-11 1-12 14-2-13-12-14 10-1 12-13Z"
		/>
	</svg>
	<h1>
		Choose a <span>
			script<svg viewBox="0 0 200 16" preserveAspectRatio="none" aria-hidden="true">
				<path d="M3 11Q91 -6 197 7Q201 8 196 10Q96 6 5 16Q-2 16 3 11" fill="var(--marker)" />
			</svg>
		</span>
	</h1>
	<p>Explore character charts and practice with flashcards.</p>
	<svg
		class="sketch right"
		viewBox="0 0 160 130"
		aria-hidden="true"
		stroke="currentColor"
		stroke-width="2.6"
		stroke-linecap="round"
		stroke-linejoin="round"
		fill="none"
	>
		<g transform="rotate(13 80 65)">
			<rect x="42" y="25" width="76" height="91" rx="10" fill="currentColor" />
			<rect x="38" y="20" width="76" height="91" rx="10" fill="#c6c1ff" />
			<path
				d="M52 80v7h17v-5c-24-14-16-42 7-42s31 28 7 42v5h17v-7"
				stroke="#202435"
				stroke-width="5"
			/>
		</g><path
			d="M132 39l10-9m-6 19 15-6m-16 16 11 1M23 16q1 12 12 13-11 1-12 14-2-13-12-14 10-1 12-13Z"
		/>
	</svg>
</div>
<ul class="choices" role="list">
	{#each data.choices as { id, label, language, lang, dir, sample, count } (id)}
		<li data-script={id}>
			<a href={resolve('/study/[id]', { id })}>
				<span class="sample" {lang} {dir} aria-hidden="true">
					{sample.map(displayGlyph).join(' ')}
				</span>
				<span class="details">
					<strong>{label}</strong>
					<span class="language">{language}</span>
					<small>{count} characters</small>
					<svg
						width="20"
						height="20"
						viewBox="0 0 24 24"
						stroke="currentColor"
						stroke-width="2"
						fill="none"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<path d="M5 12h14m-6-6 6 6-6 6" />
					</svg>
				</span>
			</a>
		</li>
	{/each}
</ul>
{#if data.planned.length}<p class="planned">
		<strong>Coming soon</strong>
		{data.planned.join(', ')}
	</p>{/if}

<style>
	.planned {
		display: flex;
		align-items: center;
	}
	a,
	a:visited {
		color: inherit;
		text-decoration: none;
	}
	.hero {
		position: relative;
		padding: clamp(3rem, 5vw, 4.75rem) 0 clamp(2.5rem, 4.4vw, 4rem);
	}
	h1 {
		font-size: clamp(2.1rem, 5.3vw, 4.25rem);
		letter-spacing: -0.065em;
		font-weight: 770;
		line-height: 1.1;
	}
	h1 span {
		position: relative;
	}
	h1 svg {
		position: absolute;
		width: 105%;
		height: 0.24em;
		left: -1%;
		bottom: -0.12em;
	}
	p {
		max-width: none;
		text-align: center;
		color: var(--caption);
		font-size: clamp(1rem, 1.5vw, 1.16rem);
		margin: 1.55rem 0 0;
		line-height: 1.55;
		letter-spacing: -0.015em;
	}
	.sketch {
		width: 15%;
		position: absolute;
		top: 50%;
		transform: translateY(-50%);
	}
	.left {
		left: 5%;
	}
	.right {
		right: 5%;
	}
	.choices {
		list-style: none;
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 1fr));
		gap: 1.25rem;
		margin: 0;
		padding: 0;
		text-align: left;
	}
	.choices li {
		display: grid;
	}
	.choices a {
		display: flex;
		flex-direction: column;
		overflow: hidden;
		background: var(--card);
		border: 1px solid var(--rule);
		border-radius: 1.1rem;
		box-shadow:
			0 3px 0 #2024350b,
			0 4px 10px #20243505;
	}
	.choices a:is(:hover, :focus-visible) {
		border-color: var(--ink);
		box-shadow: 0 4px 0 var(--ink);
	}
	@media (prefers-reduced-motion: no-preference) {
		.choices a {
			transition:
				transform 0.17s,
				box-shadow 0.17s,
				border-color 0.17s;
		}
		.choices a:hover {
			transform: translateY(-4px);
		}
	}
	.sample {
		display: grid;
		place-items: center;
		min-height: clamp(6rem, 9vw, 7.75rem);
		font-size: clamp(2rem, 3vw, 2.6rem);
		font-weight: 550;
		white-space: nowrap;
		background: var(--wash);
		color: var(--tone);
	}
	.details {
		flex: 1;
		display: grid;
		grid-template-columns: 1fr auto;
		align-items: center;
		row-gap: 0.22rem;
		padding: 1.05rem 1.15rem;
	}
	strong {
		font-size: 1.15rem;
		letter-spacing: -0.035em;
	}
	.language {
		color: var(--tone);
		font-size: 0.9rem;
		font-weight: 550;
	}
	small {
		font-size: 0.875rem;
		color: var(--caption);
	}
	.details svg {
		grid-column: 2;
		grid-row: 1/4;
	}
	.planned {
		margin-top: 2.5rem;
		justify-content: center;
		gap: 0.7rem;
		font-size: 0.93rem;
		flex-wrap: wrap;
	}
	.planned strong {
		font-size: 0.8rem;
		font-weight: 600;
		letter-spacing: 0;
		border: 1px dashed var(--caption);
		padding: 0.18rem 0.65rem;
		border-radius: 2rem;
	}
	@media (max-width: 65rem) {
		.choices {
			gap: 1rem;
		}
		.details {
			padding: 0.9rem;
		}
		strong {
			font-size: 1.05rem;
		}
		.left {
			left: 1%;
		}
		.right {
			right: 1%;
		}
	}
	@media (max-width: 58rem) {
		.choices {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
		.sample {
			font-size: 2.2rem;
		}
		.sketch {
			width: 13%;
		}
	}
	@media (max-width: 42rem) {
		.choices {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 0.85rem;
		}
		.sketch {
			display: none;
		}
		.hero p {
			max-width: 30ch;
			margin: 1.3rem auto 0;
		}
		.sample {
			font-size: clamp(1.6rem, 7.5vw, 2.25rem);
		}
	}
	@media (max-width: 24rem) {
		.details {
			padding: 0.7rem;
		}
		.details svg {
			width: 1rem;
		}
		strong {
			font-size: 1rem;
		}
		small {
			font-size: 0.78rem;
		}
	}
	@media (max-width: 20rem) {
		.choices {
			grid-template-columns: 1fr;
		}
	}
</style>
