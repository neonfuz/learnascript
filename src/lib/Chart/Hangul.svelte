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
             // Unpin if clicking the same character
             pinned = false;
             info = undefined;
         } else {
             // Pin the clicked character
             pinned = true;
             info = c;
         }
     }
 }
 // Hangul Jamo organized by traditional order
 // Basic consonants (자음)
 $: basicConsonants = [
     ["g", "n", "d", "r", "m"],
     ["b", "s", "ng", "j", "ch"],
     ["k", "t", "p", "h"]
 ].map(row => row.map(target => chars.find(({roman}) => roman === target)));
 
 // Double consonants (쌍자음)
 $: doubleConsonants = ["kk", "tt", "pp", "ss", "jj"].map(target => 
     chars.find(({roman}) => roman === target)
 );
 
 // Basic vowels (단모음)
 $: basicVowels = [
     ["a", "eo", "o", "u", "eu", "i"],
     ["ae", "e"]
 ].map(row => row.map(target => chars.find(({roman}) => roman === target)));
 
 // Y-vowels (야/여/요/유 계열)
 $: yVowels = [
     ["ya", "yeo", "yo", "yu"],
     ["yae", "ye"]
 ].map(row => row.map(target => chars.find(({roman}) => roman === target)));
 
 // W-vowels and diphthongs (와/워 계열)
 $: wVowels = [
     ["wa", "wae", "oe"],
     ["wo", "we", "wi", "ui"]
 ].map(row => row.map(target => chars.find(({roman}) => roman === target)));
</script>

<div class="hangul-grid">
    <section class="section">
        <h3>Basic Consonants (자음)</h3>
        {#each basicConsonants as row}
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
        <h3>Double Consonants (쌍자음)</h3>
        <div class="row">
            {#each doubleConsonants as c}
                <span on:pointerenter={enter(c)} on:pointerleave={leave} on:click={click(c)} class:pinned={pinned && info === c}>
                    {c ? c.char : ''}
                </span>
            {/each}
        </div>
    </section>
    
    <section class="section">
        <h3>Basic Vowels (모음)</h3>
        {#each basicVowels as row}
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
        <h3>Y-Vowels (야/여/요/유)</h3>
        {#each yVowels as row}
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
        <h3>W-Vowels & Diphthongs (와/워)</h3>
        {#each wVowels as row}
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
 .hangul-grid {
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
