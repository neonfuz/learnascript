<script lang="ts">
	import '@fontsource-variable/inter';
	import '../app.css';
	import { asset, resolve } from '$app/paths';
	import { theme } from '#lib/theme/theme.svelte.js';
	import type { LayoutProps } from './$types';

	let guide: HTMLDialogElement;
	let { children }: LayoutProps = $props();

	$effect(() => theme.init());
</script>

<svelte:head>
	<link rel="icon" href={asset('favicon.png')} />
</svelte:head>

<div class="app">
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
	<main>{@render children()}</main>
</div>

<style>
	header,
	.brand,
	.theme {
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
	@media (max-width: 42rem) {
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
	}
	@media (max-width: 20rem) {
		header {
			flex-wrap: wrap;
		}
	}
</style>
