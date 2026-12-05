<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';

	const notFound = $derived(page.status === 404);
	const heading = $derived(notFound ? 'Page not found' : 'Something went wrong');
</script>

<svelte:head>
	<title>{heading} · Learn A Script</title>
</svelte:head>

<section>
	<h2>{heading}</h2>
	<p>
		{#if notFound}
			There's nothing at this address. The script you're looking for may not be ready yet, or the
			link may be mistyped.
		{:else}
			{page.error?.message ?? 'An unexpected error occurred.'}
		{/if}
	</p>
	<a class="button" href={resolve('/')}>Back to the home page</a>
</section>
