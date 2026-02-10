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
</script>

<div class="row">
    {#each chars as c}
        <span on:pointerenter={enter(c)} on:pointerleave={leave} on:click={click(c)} class:pinned={pinned && info === c}>
            {c.char}
        </span>
    {/each}
</div>
<div class="row">
    {#each chars as c}
        <span on:pointerenter={enter({...c, char: c.char2})} on:pointerleave={leave} on:click={click({...c, char: c.char2})} class:pinned={pinned && info?.char === c.char2}>
            {c.char2}
        </span>
    {/each}
</div>

<style>
 .row {
     display: flex;
     flex-wrap: wrap;
 }
 span {
     padding: .2em;
     text-align: center;
     user-select: none;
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
