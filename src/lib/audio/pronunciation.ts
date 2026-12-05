const kanaClips = import.meta.glob<string>('./kana/*.mp3', {
	eager: true,
	query: '?url&no-inline',
	import: 'default'
});

let player: HTMLAudioElement | undefined;

/** Called from a user gesture so the browser can start playback immediately. */
export function playPronunciation(scriptId: string, roman: string | undefined) {
	if (scriptId !== 'hiragana' && scriptId !== 'katakana') return;
	const src = kanaClips[`./kana/${roman}.mp3`];
	if (!src) return;

	player ??= new Audio();
	// Setting src also restarts a repeated syllable and interrupts any previous one.
	player.src = src;
	void player.play().catch(() => {
		// Playback can be interrupted by the next character or blocked by the browser.
	});
}
