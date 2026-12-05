import { expect, it, vi } from 'vitest';
import { loadCharacters } from '#lib/server/scripts.js';
import { playPronunciation } from './pronunciation.js';

it('plays the matching bundled clip for every kana and skips other scripts', () => {
	const played: string[] = [];
	class AudioStub {
		src = '';
		play() {
			played.push(this.src);
			return Promise.resolve();
		}
	}
	vi.stubGlobal('Audio', AudioStub);
	try {
		for (const id of ['hiragana', 'katakana']) {
			const characters = loadCharacters(id);
			played.length = 0;
			for (const { roman } of characters) playPronunciation(id, roman);
			expect(
				played.map((url) => new URL(url, 'https://example.org').pathname.split('/').pop())
			).toEqual(characters.map(({ roman }) => `${roman}.mp3`));
		}
		played.length = 0;
		playPronunciation('greek', 'a');
		expect(played).toEqual([]);
	} finally {
		vi.unstubAllGlobals();
	}
});
