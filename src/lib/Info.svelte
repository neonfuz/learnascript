<script>
	import { pronounce, isAvailable } from './pronunciation.js';
	import { pronunciationRate } from './state.js';
	/** @type {{char?: string, roman?: string, ipa?: string, pronunciation?: string}|undefined} */
	export let info;
	export let language = '';
	
	let isPlaying = false;
	let showSpeedControl = false;
	
	async function handlePronounce() {
		if (!info?.roman || isPlaying) return;
		
		if (!isAvailable()) {
			console.warn('Web Speech API not available');
			return;
		}
		
		isPlaying = true;
		try {
			await pronounce(info.roman, { 
				lang: language, 
				rate: $pronunciationRate,
				pronunciation: info?.pronunciation || undefined
			});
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
		{#if isAvailable()}
			<div class="speed-control">
				<button 
					class="speed-toggle"
					on:click={() => showSpeedControl = !showSpeedControl}
					title="Adjust pronunciation speed"
				>
					⚙️ Speed: {$pronunciationRate.toFixed(1)}x
				</button>
				{#if showSpeedControl}
					<div class="speed-slider">
						<input
							type="range"
							min="0.5"
							max="2.0"
							step="0.1"
							bind:value={$pronunciationRate}
							on:input={() => localStorage.setItem('pronunciationRate', $pronunciationRate.toString())}
						/>
						<div class="speed-labels">
							<span>0.5x</span>
							<span>1.0x</span>
							<span>2.0x</span>
						</div>
					</div>
				{/if}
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
  .speed-control {
      margin-top: 0.5em;
      text-align: center;
  }
  .speed-toggle {
      background: none;
      border: 1px solid #ccc;
      border-radius: 0.5rem;
      padding: 0.3rem 0.6rem;
      cursor: pointer;
      font-size: 0.85rem;
      color: var(--text-color, #333);
  }
  .speed-toggle:hover {
      background: rgba(128, 128, 128, 0.1);
  }
  .speed-slider {
      margin-top: 0.3em;
      padding: 0.3em;
  }
  .speed-slider input[type="range"] {
      width: 100%;
      cursor: pointer;
  }
  .speed-labels {
      display: flex;
      justify-content: space-between;
      font-size: 0.7rem;
      color: #666;
      margin-top: 0.2em;
  }
</style>
