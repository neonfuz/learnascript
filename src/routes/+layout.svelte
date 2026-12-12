<script lang="ts">
	import '@fontsource-variable/inter';
	import '../app.css';
	import { page } from '$app/state';
	import { asset, resolve } from '$app/paths';
	import { theme } from '#lib/theme/theme.svelte.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	$effect(() => theme.init());
</script>

<svelte:head>
	<link rel="icon" href={asset('favicon.png')} />
</svelte:head>

<div class="app" class:home={page.route.id === '/'}>
	{#if page.route.id !== '/'}
		<div class="background" aria-hidden="true"></div>

		<header>
			<section>
				<h1><a href={resolve('/')}>LEARN A SCRIPT . XYZ</a></h1>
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
			</section>
		</header>
	{/if}

	<main>
		{@render children()}
	</main>
</div>

<style>
	.home {
		background: var(--paper);
		color: var(--ink);
	}
	h1 a,
	h1 a:visited {
		color: var(--font-color);
		text-decoration: none;
	}

	h1 a:hover {
		text-decoration: underline;
	}

	/* The title card, with the theme toggle beside the title. */
	header > section {
		display: flex;
		align-items: center;
		gap: 1rem;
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
