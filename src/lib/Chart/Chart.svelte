<script>
	import Arabic from './Arabic.svelte';
	import Bopomofo from './Bopomofo.svelte';
	import Euro from './Euro.svelte';
	import Georgian from './Georgian.svelte';
	import Hangul from './Hangul.svelte';
	import JP from './JP.svelte';
	import Thai from './Thai.svelte';
 export let chars;
 export let lang;
 export let info;
	const pathMap = new Map([
		['arabic', Arabic],
		['armenian', Euro],
		['bopomofo', Bopomofo],
		['georgian', Georgian],
		['greek', Euro],
		['hangul', Hangul],
		['russian', Euro],
		['hiragana', JP],
		['katakana', JP],
		['thai', Thai],
	])
 $: component = pathMap.get(lang);
</script>

<svelte:component this={component} {chars} bind:info />
