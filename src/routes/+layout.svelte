<script lang="ts">
	import '@fontsource-variable/inter';
	import '../app.css';
	import { asset, resolve } from '$app/paths';
	import { theme } from '#lib/theme/theme.svelte.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	$effect(() => theme.init());
</script>

<svelte:head>
	<link rel="icon" href={asset('favicon.png')} />
</svelte:head>

<div class="app">
	<div class="background" aria-hidden="true"></div>

	<header>
		<section>
			<h1><a href={resolve('/')}>LEARN A SCRIPT . XYZ</a></h1>
		</section>
	</header>

	<main>
		{@render children()}
	</main>

	<footer>
		<p>
			<span>WIP: website is online for testing,</span>
			<span>not ready for general use</span>
		</p>
		<button
			type="button"
			class="theme-toggle"
			aria-label="Dark mode"
			aria-pressed={theme.dark}
			title="Toggle dark mode"
			onclick={() => theme.toggle()}
		>
			<span aria-hidden="true">🌓</span>
		</button>
	</footer>
</div>

<style>
	h1 a,
	h1 a:visited {
		color: var(--font-color);
		text-decoration: none;
	}

	h1 a:hover {
		text-decoration: underline;
	}

	/*
	 * A bar along the bottom of the viewport. Sticky rather than fixed: it stays in the page
	 * flow, so at the end of the page it sits below the content instead of covering it.
	 */
	footer {
		position: sticky;
		bottom: 0;
		z-index: 2;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 1rem;
		min-height: 4rem;
		margin-top: 1rem;
		padding: 0.5rem 1rem;
		background: var(--box-color);
		box-shadow: var(--box-shadow);
	}

	footer p {
		margin: 0;
		max-width: none;
		text-align: center;
	}

	footer p span {
		display: inline-block;
	}

	.theme-toggle {
		flex: none;
		display: grid;
		place-items: center;
		width: 2.75rem;
		height: 2.75rem;
		padding: 0;
		font-size: 1.4rem;
		line-height: 1;
	}
</style>
