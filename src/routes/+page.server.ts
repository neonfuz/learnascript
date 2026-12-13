import { loadCharacters } from '#lib/server/scripts.js';
import { readyScripts, scripts } from '#lib/scripts/registry.js';
import type { PageServerLoad } from './$types';

const languageNames = new Intl.DisplayNames('en', { type: 'language' });

export const load: PageServerLoad = () => ({
	choices: readyScripts.map(({ id, name, lang, dir }) => {
		const characters = loadCharacters(id);
		return {
			count: characters.length,
			id,
			label: name.split(' (')[0],
			language: lang === 'zh-TW' ? 'Mandarin Chinese' : languageNames.of(lang),
			lang,
			dir,
			sample: characters.slice(0, 3).map(({ char, lower }) => lower ?? char)
		};
	}),
	planned: scripts.filter((script) => script.status === 'planned').map((script) => script.name)
});
