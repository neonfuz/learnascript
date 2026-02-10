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
 // Arabic alphabet - 28 letters in traditional abjad order
 // Organized in rows for display (RTL language)
 $: rows = [
     ["aa", "b", "t", "th"],
     ["j", "7", "kh"],
     ["d", "dh", "r", "z"],
     ["s", "sh", "9", "9'"],
     ["6", "dth", "3", "gh"],
     ["f", "q", "k"],
     ["l", "m", "n", "h"],
     ["w", "y"]
 ].map(row => row.map(target => chars.find(({roman}) => roman === target)));
</script>

<div class="arabic-grid" dir="rtl">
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
 .arabic-grid {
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
