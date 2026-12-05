import { loadCharacters } from '#lib/server/scripts.js';
import { readyScripts, scripts } from '#lib/scripts/registry.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => ({
	choices: readyScripts.map(({ id, name, lang, dir }) => ({
		id,
		label: name.split(' (')[0],
		lang,
		dir,
		sample: loadCharacters(id)
			.slice(0, 3)
			.map(({ char, lower }) => lower ?? char)
	})),
	planned: scripts.filter((script) => script.status === 'planned').map((script) => script.name)
});
