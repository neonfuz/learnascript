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
		<div class="char">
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
		{#if info?.roman && isAvailable()}
			<button 
				class="pronounce-btn" 
				on:click={handlePronounce}
				disabled={isPlaying}
				title="Listen to pronunciation"
			>
				<span class:playing={isPlaying}>🔊</span>
			</button>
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
 }
 .info .ipa {
     font-size: 1em;
     color: #666;
     font-family: 'Times New Roman', Times, serif;
     margin-top: 0.2em;
 }
 .pronounce-btn {
     background: none;
     border: none;
     cursor: pointer;
     font-size: 1.5em;
     padding: 0.2em;
     margin-top: 0.3em;
     opacity: 0.7;
     transition: opacity 0.2s;
 }
 .pronounce-btn:hover:not(:disabled) {
     opacity: 1;
 }
 .pronounce-btn:disabled {
     cursor: not-allowed;
     opacity: 0.4;
 }
 .pronounce-btn span {
     display: inline-block;
     transition: transform 0.2s;
 }
 .pronounce-btn span.playing {
     animation: pulse 0.5s ease-in-out infinite;
 }
 @keyframes pulse {
     0%, 100% { transform: scale(1); }
     50% { transform: scale(1.1); }
 }
</style>
