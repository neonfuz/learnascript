<script>
	import { pronounce, isAvailable } from './pronunciation.js';
	/** @type {{char?: string, roman?: string, ipa?: string}|undefined} */
	export let info;
	export let language = '';
	
	let isPlaying = false;
	
	async function handlePronounce() {
		if (!info?.roman || isPlaying) return;
		
		if (!isAvailable()) {
			console.warn('Web Speech API not available');
			return;
		}
		
		isPlaying = true;
		try {
			await pronounce(info.roman, { lang: language });
		} catch (err) {
			console.warn('Pronunciation failed:', err);
		} finally {
			isPlaying = false;
		}
	}
</script>

<div class="info">
	{#if info}
		<div 
			class="char" 
			class:clickable={info?.roman && isAvailable()}
			class:playing={isPlaying}
			on:click={handlePronounce}
			title={info?.roman && isAvailable() ? "Click to hear pronunciation" : ""}
		>
			{info?.char}
		</div>
		<div class="reading">
			{info?.roman}
		</div>
		{#if info?.ipa}
			<div class="ipa">
				/{info.ipa}/
			</div>
		{/if}
	{/if}
</div>

<style>
 .info {
     display: flex;
     flex-direction: column;
     min-width: 5em;
     min-height: 6em;
     outline: solid #ccc .125rem;
     border-radius: 1rem;
     padding: .2rem;
     margin: 1rem;
 }
  .info .char {
      font-size: 5em;
      transition: transform 0.1s;
  }
  .info .char.clickable {
      cursor: pointer;
  }
  .info .char.clickable:hover {
      transform: scale(1.05);
  }
  .info .char.clickable:active {
      transform: scale(0.98);
  }
  .info .char.playing {
      animation: pulse 0.5s ease-in-out infinite;
  }
  @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.05); }
  }
  .info .ipa {
      font-size: 1em;
      color: #666;
      font-family: 'Times New Roman', Times, serif;
      margin-top: 0.2em;
  }
</style>
