<script>
 export let chars;
 export let info;
 function enter(c) {
     return e => {
         if (!e.isPrimary) return;
         info = c;
     }
 }
 function leave(e) {
     if (!e.isPrimary) return;
     info = undefined;
 }
</script>

<div class="row">
    {#each chars as c}
        <span on:pointerenter={enter(c)} on:pointerleave={leave}>
            {c.char}
        </span>
    {/each}
</div>
<div class="row">
    {#each chars as c}
        <span on:pointerenter={enter({...c, char: c.char2})} on:pointerleave={leave}>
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
 }
</style>
