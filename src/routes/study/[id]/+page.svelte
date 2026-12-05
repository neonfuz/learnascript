<script lang="ts">
	import { resolve } from '$app/paths';
	import { displayGlyph } from '#lib/scripts/display.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<!-- Placeholder: the chart and info panel come with the UI work. -->
<section>
	<h2>{data.script.name}</h2>
	<p lang={data.script.lang} dir={data.script.dir}>
		{data.characters.map((c) => displayGlyph(c.char)).join(' ')}
	</p>
	<a href={resolve('/study/[id]/quiz', { id: data.script.id })}>Study</a>
</section>
