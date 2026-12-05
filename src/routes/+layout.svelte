<script lang="ts">
	import '../app.css';
	import { asset, resolve } from '$app/paths';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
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
		<section>WIP: website is online for testing, not ready for general use</section>
	</footer>
</div>
