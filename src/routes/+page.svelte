<script>
 import Quiz from '$lib/Quiz.svelte';

	const languages = [
		{ name: 'Arabic (Arabic)', id: 'arabic', wip: true },
		{ name: 'Armenian (Armenian)', id: 'armenian' },
		{ name: 'Bopomofo (Chinese)', id: 'bopomofo' },
		{ name: 'Cyrillic (Russian)', id: 'russian' },
		{ name: 'Devanagari (Hindi)', id: 'hindi', wip: true },
		{ name: 'Georgian (Mkhedruli)', id: 'georgian' },
		{ name: 'Greek (Greek)', id: 'greek' },
		{ name: 'Hangul (Korean)', id: 'hangul' },
		{ name: 'Hiragana (Japanese)', id: 'hiragana' },
		{ name: 'Katakana (Japanese)', id: 'katakana' },
		{ name: 'Thai (Thai)', id: 'thai' },
	];
 $: categories = {
     ready: languages.filter(({wip}) => !wip),
     wip: languages.filter(({wip}) => wip),
 }
</script>

<section>
    <h2>Instructions</h2>
    <p>
        This website is a tool to learn scripts for various languages. Select
        a language, preview it, select options (WIP), and click study.
    </p>
    <p>
        You will be quizzed on each character in the script. If you don't
        remember a character, click it to reveal it's reading.
    </p>
    <p>
        Score is shown in the lower right: completed without revealing / total
        completed.
    </p>
</section>
<section>
    <h2>Languages</h2>
    <ul>
        {#each categories.ready as lang}
            <li><a class:wip={lang.wip} href={'study/'+lang.id}>{lang.name}</a></li>
        {/each}
    </ul>
    <section>
        <h3>Planned</h3>
        <ul>
            {#each categories.wip as lang}
                <li><a class:wip={lang.wip} href={'study/'+lang.id}>{lang.name}</a></li>
            {/each}
        </ul>
    </section>
</section>

<style>
 li {
     margin-bottom: .5em;
 }
 a,
 a:visited {
     color: var(--link-color);
 }
 a.wip {
     color: grey;
 }
 section {
     margin-top: 1em;
 }
</style>
