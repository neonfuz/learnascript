<script lang="ts">
	import { resolve } from '$app/paths';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<!-- Placeholder: the quiz comes with the quiz work. -->
<section>
	<h2>{data.script.name} quiz</h2>
	<p>{data.characters.length} characters</p>
	<a href={resolve('/study/[id]', { id: data.script.id })}>Back to the chart</a>
</section>
