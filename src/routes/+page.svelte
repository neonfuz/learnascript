<script lang="ts">
	import { resolve } from '$app/paths';
	import { displayGlyph } from '#lib/scripts/display.js';
	import { theme } from '#lib/theme/theme.svelte.js';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
	let guide: HTMLDialogElement;
</script>

<svelte:head>
	<title>Learn A Script</title>
	<meta
		name="description"
		content="Explore writing systems with interactive character charts and practice reading them with flashcard quizzes."
	/>
</svelte:head>

<div class="picker">
	<header>
		<a class="brand" href={resolve('/')}>
			<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
				<rect
					x="4"
					y="6"
					width="23"
					height="29"
					rx="5"
					fill="currentColor"
					transform="rotate(-14 15 20)"
				/>
				<g transform="rotate(9 24 20)">
					<rect
						x="11"
						y="4"
						width="25"
						height="31"
						rx="5"
						fill="var(--marker)"
						stroke="var(--paper)"
						stroke-width="2"
					/><path
						d="M17 26l6.5-14L30 26m-10-5h7"
						stroke="white"
						stroke-width="3"
						stroke-linejoin="round"
						stroke-linecap="round"
						fill="none"
					/>
				</g>
			</svg>
			Learn a Script
		</a>
		<button class="help" onclick={() => guide.showModal()}>How it works</button>
		<button
			class="theme"
			aria-label="Dark mode"
			aria-pressed={theme.dark}
			onclick={() => theme.toggle()}
		>
			<svg
				viewBox="0 0 24 24"
				width="21"
				height="21"
				fill="none"
				stroke="currentColor"
				stroke-width="1.9"
				stroke-linejoin="round"
				stroke-linecap="round"
				aria-hidden="true"
			>
				{#if theme.dark}<circle cx="12" cy="12" r="4" /><path
						d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"
					/>
				{:else}<path d="M21 13A9 9 0 1 1 11 3a7.5 7.5 0 0 0 10 10Z" />{/if}
			</svg>
		</button>
	</header>
	<dialog bind:this={guide} aria-labelledby="guide-title">
		<h2 id="guide-title">How it works</h2>
		<ol>
			<li>Choose a script to open its character chart.</li>
			<li>Select characters to practice, or leave them unselected to study the whole chart.</li>
			<li>
				Choose <strong>Study</strong> and type the spelling in Latin letters for each character. Press
				Enter to reveal an answer.
			</li>
		</ol>
		<form method="dialog"><button class="primary">Got it</button></form>
	</dialog>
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
		{#each data.choices as { id, label, lang, dir, sample, count } (id)}
			<li>
				<a href={resolve('/study/[id]', { id })}>
					<span class="sample" {lang} {dir} aria-hidden="true">
						{sample.map(displayGlyph).join(' ')}
					</span>
					<span class="details">
						<strong>{label}</strong><small>{count} characters</small>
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
</div>

<style>
	.picker {
		width: min(70rem, 92%);
		margin: auto;
		padding-bottom: 3rem;
	}
	header,
	.brand,
	.theme,
	.planned {
		display: flex;
		align-items: center;
	}
	header {
		gap: 1.4rem;
		padding: 1.35rem 0;
		border-bottom: 1px solid var(--rule);
	}
	a,
	a:visited {
		color: inherit;
		text-decoration: none;
	}
	.brand {
		gap: 0.6rem;
		font-size: 1.35rem;
		letter-spacing: -0.055em;
		font-weight: 780;
		margin-right: auto;
	}
	header button {
		padding: 0;
		box-shadow: none;
		background: none;
		border: none;
		color: inherit;
		font-size: 0.93rem;
		font-weight: 600;
		min-height: 2.75rem;
	}
	.help:hover {
		background: none;
	}
	.theme {
		justify-content: center;
		width: 2.75rem;
		border-radius: 50%;
		border: 1px solid var(--rule);
		background: var(--card);
	}
	dialog {
		width: min(26rem, 90%);
		padding: 2rem;
		background: var(--card);
		color: var(--ink);
		border: none;
		border-radius: 1.25rem;
	}
	dialog::backdrop {
		background: #12142680;
	}
	ol {
		text-align: left;
		line-height: 1.6;
		padding-left: 1.2rem;
	}
	ol li {
		margin-bottom: 1rem;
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
	.choices a {
		display: block;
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
	.choices li {
		--tint: #ffdfcc;
		--glyph: #a74018;
	}
	.choices li:nth-child(10n + 2) {
		--tint: #e3defe;
		--glyph: #5941a5;
	}
	.choices li:nth-child(10n + 3) {
		--tint: #d0eee3;
		--glyph: #176c57;
	}
	.choices li:nth-child(10n + 4) {
		--tint: #ffe9ac;
		--glyph: #8c540b;
	}
	.choices li:nth-child(10n + 5) {
		--tint: #fad9e5;
		--glyph: #9d365c;
	}
	.choices li:nth-child(10n + 6) {
		--tint: #d4e7ff;
		--glyph: #2859a4;
	}
	.choices li:nth-child(10n + 7) {
		--tint: #fbd6ca;
		--glyph: #ac3f32;
	}
	.choices li:nth-child(10n + 8) {
		--tint: #e2eec5;
		--glyph: #4b691c;
	}
	.choices li:nth-child(10n + 9) {
		--tint: #f0dafa;
		--glyph: #82439b;
	}
	.choices li:nth-child(10n) {
		--tint: #c9edf2;
		--glyph: #176675;
	}
	.sample {
		display: grid;
		place-items: center;
		min-height: clamp(6rem, 9vw, 7.75rem);
		font-size: clamp(2rem, 3vw, 2.6rem);
		font-weight: 550;
		white-space: nowrap;
		background: var(--tint);
		color: var(--glyph);
	}
	:global(.dark) .sample {
		background: color-mix(in srgb, var(--glyph) 48%, var(--card));
		color: var(--tint);
	}
	.details {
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
	small {
		font-size: 0.875rem;
		color: var(--caption);
	}
	.details svg {
		grid-column: 2;
		grid-row: 1/3;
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
		.brand {
			font-size: 1.1rem;
			gap: 0.3rem;
		}
		.brand svg {
			width: 2rem;
		}
		header {
			gap: 0.75rem;
			padding: 1rem 0;
		}
		.help {
			font-size: 0.82rem;
		}
		.sample {
			font-size: clamp(1.6rem, 7.5vw, 2.25rem);
		}
	}
	@media (max-width: 24rem) {
		header {
			gap: 0.4rem;
		}
		.brand {
			font-size: 1rem;
		}
		.brand svg {
			width: 1.6rem;
		}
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
		header {
			flex-wrap: wrap;
		}
	}
</style>
