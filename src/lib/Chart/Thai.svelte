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

  // Group characters by consonant class and vowels
  $: middleClass = chars.filter(c => 
    ['ก', 'จ', 'ฉ', 'ช', 'ซ', 'ฎ', 'ฏ', 'ฐ', 'ฑ'].includes(c.char)
  );
  
  $: highClass = chars.filter(c => 
    ['ข', 'ฃ', 'ฅ', 'ฆ', 'ศ', 'ษ', 'ส', 'ห', 'ฬ', 'ฮ'].includes(c.char)
  );
  
  $: lowClass = chars.filter(c => 
    ['ค', 'ฅ', 'ฆ', 'ง', 'จ', 'ฉ', 'ช', 'ซ', 'ด', 'ต', 'ถ', 'ท', 'ธ', 'น', 'บ', 'ป', 'ผ', 'พ', 'ภ', 'ม', 'ย', 'ร', 'ล', 'ว', 'ศ', 'ษ', 'ส', 'ห', 'ฬ', 'อ', 'ฮ'].includes(c.char)
  );
  
  $: vowels = chars.filter(c => 
    ['ะ', 'า', 'ิ', 'ี', 'ึ', 'ื', 'ุ', 'ู', 'เ', 'แ', 'โ', 'ใ', 'ไ', 'อ', 'ย', 'ว', 'ฤ', 'ฤๅ', 'ฦ', 'ฦๅ'].includes(c.char)
  );
</script>

<div class="thai-chart">
  <section>
    <h3>Middle Class Consonants</h3>
    <div class="row">
      {#each middleClass as c}
        <span on:pointerenter={enter(c)} on:pointerleave={leave} on:click={click(c)} class:pinned={pinned && info === c}>
          {c.char}
        </span>
      {/each}
    </div>
  </section>
  
  <section>
    <h3>High Class Consonants</h3>
    <div class="row">
      {#each highClass as c}
        <span on:pointerenter={enter(c)} on:pointerleave={leave} on:click={click(c)} class:pinned={pinned && info === c}>
          {c.char}
        </span>
      {/each}
    </div>
  </section>
  
  <section>
    <h3>Low Class Consonants</h3>
    <div class="row">
      {#each lowClass as c}
        <span on:pointerenter={enter(c)} on:pointerleave={leave} on:click={click(c)} class:pinned={pinned && info === c}>
          {c.char}
        </span>
      {/each}
    </div>
  </section>
  
  <section>
    <h3>Vowels</h3>
    <div class="row">
      {#each vowels as c}
        <span on:pointerenter={enter(c)} on:pointerleave={leave} on:click={click(c)} class:pinned={pinned && info === c}>
          {c.char}
        </span>
      {/each}
    </div>
  </section>
</div>

<style>
  .thai-chart {
    display: flex;
    flex-direction: column;
    gap: 1em;
  }
  
  section {
    display: flex;
    flex-direction: column;
    gap: 0.5em;
  }
  
  h3 {
    margin: 0;
    font-size: 1em;
    color: var(--text-color);
    opacity: 0.8;
  }
  
  .row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.2em;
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
