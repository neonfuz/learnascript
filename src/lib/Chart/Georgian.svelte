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
 // Georgian Mkhedruli - 33 letters in traditional order
 // Organized in rows of the traditional alphabet
 $: rows = [
     ["a", "b", "g", "d", "e", "v", "z", "t", "i"],
     ["k", "l", "m", "n", "o", "p", "zh", "r", "s"],
     ["t", "u", "p", "k", "gh", "q", "sh", "ch", "ts"],
     ["dz", "ts_ej", "ch_ej", "kh", "j", "h"]
 ].map(row => row.map(target => chars.find(({roman}) => roman === target)));
</script>

<div class="georgian-grid">
 {#each rows as row}
     <div class="row">
         {#each row as c}
             <span on:pointerenter={enter(c)} on:pointerleave={leave}>
                 {c ? c.char : ''}
             </span>
         {/each}
     </div>
 {/each}
</div>

<style>
 .georgian-grid {
     width: 100%;
     max-width: 300px;
     user-select: none;
 }
 .row {
     display: flex;
 }
 span {
     padding: .2em;
     text-align: center;
     flex: 1;
 }
</style>
