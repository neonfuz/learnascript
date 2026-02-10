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
              <span on:pointerenter={enter(c)} on:pointerleave={leave} on:click={click(c)} class:pinned={pinned && info === c}>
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
