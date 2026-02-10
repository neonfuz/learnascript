<script>
 export let chars;
 export let info;
 let pinned = false;
 
 function enter(c) {
     return e => {
         if (!e.isPrimary || pinned) return;
         info = c;
     }
 }
 function leave(e) {
     if (!e.isPrimary || pinned) return;
     info = undefined;
 }
 function click(c) {
     return e => {
         if (!e.isPrimary) return;
         if (pinned && info === c) {
             pinned = false;
             info = undefined;
         } else {
             pinned = true;
             info = c;
         }
     }
 }
 // Bopomofo organized by phonetic categories
 $: consonants = [
     ["b", "p", "m", "f"],           // Labials (唇音)
     ["d", "t", "n", "l"],           // Alveolars (舌尖音)
     ["g", "k", "h"],                // Velars (舌根音)
     ["j", "q", "x"],                // Palatals (舌面音)
     ["zh", "ch", "sh", "r"],        // Retroflexes (舌尖後音)
     ["z", "c", "s"]                 // Sibilants (舌尖前音)
 ].map(row => row.map(target => chars.find(({roman}) => roman === target)));
 
 $: medials = ["i", "u", "v"].map(target => 
     chars.find(({roman}) => roman === target)
 );
 
 $: finals = [
     ["a", "o", "e", "ie"],          // Simple vowels
     ["ai", "ei", "ao", "ou"],       // Diphthongs
     ["an", "en", "ang", "eng", "er"] // Nasals + er
 ].map(row => row.map(target => chars.find(({roman}) => roman === target)));
</script>

<div class="bopomofo-grid">
    <section class="section">
        <h3>Initials (聲母)</h3>
        {#each consonants as row}
            <div class="row">
                {#each row as c}
                    <span on:pointerenter={enter(c)} on:pointerleave={leave} on:click={click(c)} class:pinned={pinned && info === c}>
                        {c ? c.char : ''}
                    </span>
                {/each}
            </div>
        {/each}
    </section>
    
    <section class="section">
        <h3>Medials (介音)</h3>
        <div class="row">
            {#each medials as c}
                <span on:pointerenter={enter(c)} on:pointerleave={leave} on:click={click(c)} class:pinned={pinned && info === c}>
                    {c ? c.char : ''}
                </span>
            {/each}
        </div>
    </section>
    
    <section class="section">
        <h3>Finals (韻母)</h3>
        {#each finals as row}
            <div class="row">
                {#each row as c}
                    <span on:pointerenter={enter(c)} on:pointerleave={leave} on:click={click(c)} class:pinned={pinned && info === c}>
                        {c ? c.char : ''}
                    </span>
                {/each}
            </div>
        {/each}
    </section>
</div>

<style>
 .bopomofo-grid {
     width: 100%;
     max-width: 300px;
     user-select: none;
 }
 .section {
     margin-bottom: 1em;
 }
 h3 {
     font-size: 0.9em;
     color: var(--text-secondary, #666);
     margin-bottom: 0.3em;
     font-weight: normal;
 }
 .row {
     display: flex;
 }
 span {
     padding: .2em;
     text-align: center;
     cursor: pointer;
     transition: background-color 0.2s;
 }
 span:hover {
     background-color: rgba(0, 0, 0, 0.05);
 }
 span.pinned {
     background-color: rgba(0, 123, 255, 0.1);
     outline: 2px solid rgba(0, 123, 255, 0.3);
 }
</style>
