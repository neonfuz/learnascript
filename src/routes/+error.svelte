<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';

	const notFound = $derived(page.status === 404);
	const heading = $derived(notFound ? 'Page not found' : 'Something went wrong');
</script>

<svelte:head>
	<title>{heading} · Learn A Script</title>
</svelte:head>

<section class="sheet">
	<strong>{page.status}</strong>
	<h1 class="page-title">{heading}</h1>
	<p>
		{#if notFound}
			There's nothing at this address. The script you're looking for may not be ready yet, or the
			link may be mistyped.
		{:else}
			{page.error?.message ?? 'An unexpected error occurred.'}
		{/if}
	</p>
	<a class="button primary" href={resolve('/')}>Back to the home page</a>
</section>

<style>
	section {
		width: min(100%, 34rem);
		margin: clamp(2rem, 8vw, 6rem) auto;
		padding: clamp(1rem, 5vw, 3rem);
	}
	strong {
		display: inline-block;
		transform: rotate(-7deg);
		background: #ffdfcc;
		color: #a74018;
		border-radius: 0.8rem;
		padding: 0.6rem 1rem;
		font-size: 1.6rem;
		margin-bottom: 1.5rem;
		box-shadow: 3px 3px var(--ink);
	}
	p {
		margin: 1.5rem auto;
		text-align: center;
		color: var(--caption);
		overflow-wrap: anywhere;
	}
</style>
