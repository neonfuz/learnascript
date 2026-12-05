<script lang="ts">
	import { resolve } from '$app/paths';
	import { readyScripts } from '#lib/scripts/registry.js';
</script>

<!-- Placeholder: the real home page comes with the UI work. -->
<section>
	<h2>Languages</h2>
	<ul>
		{#each readyScripts as script (script.id)}
			<li><a href={resolve('/study/[id]', { id: script.id })}>{script.name}</a></li>
		{/each}
	</ul>
</section>
