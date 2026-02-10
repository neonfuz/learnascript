<script>
 import Bopomofo from './Bopomofo.svelte';
 import Euro from './Euro.svelte';
 import Hangul from './Hangul.svelte';
 import JP from './JP.svelte';
 export let chars;
 export let lang;
 export let info;
 const pathMap = new Map([
     ['bopomofo', Bopomofo],
     ['greek', Euro],
     ['hangul', Hangul],
     ['russian', Euro],
     ['hiragana', JP],
     ['katakana', JP],
 ])
 $: component = pathMap.get(lang);
</script>

<svelte:component this={component} {chars} bind:info />
