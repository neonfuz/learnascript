import Papa from 'papaparse';
import { error } from '@sveltejs/kit';
import { getScript } from '#lib/scripts/registry.js';
import { resolveLayout } from '#lib/scripts/resolve.js';
import type { Character, Layout, Script } from '#lib/scripts/types.js';

// Bundled at build time; the pages are prerendered, so none of this reaches the browser.
const csvFiles = import.meta.glob<string>('/src/lib/scripts/data/*.csv', {
	query: '?raw',
	import: 'default',
	eager: true
});

/** Parses `src/lib/scripts/data/<id>.csv`. Throws if the file is missing or malformed. */
export function loadCharacters(id: string): Character[] {
	const csv = csvFiles[`/src/lib/scripts/data/${id}.csv`];
	if (csv === undefined) throw new Error(`No data file for script "${id}"`);

	const { data, errors } = Papa.parse<Record<string, string | undefined>>(csv, {
		header: true,
		skipEmptyLines: 'greedy',
		transform: (value) => value.trim()
	});
	if (errors.length > 0) {
		const [first] = errors;
		throw new Error(`data/${id}.csv, row ${first.row ?? '?'}: ${first.message}`);
	}

	return data.map((row) => {
		const character: Character = { char: row.char ?? '', roman: row.roman ?? '' };
		if (row.lower) character.lower = row.lower;
		if (row.ipa) character.ipa = row.ipa;
		return character;
	});
}

export interface StudyData {
	script: Script;
	characters: Character[];
	layout: Layout;
}

/** Everything the `/study/<id>` pages need. 404s for unknown and planned scripts. */
export function getStudyData(id: string): StudyData {
	const script = getScript(id);
	if (script?.status !== 'ready') error(404, 'There is no script with that name.');
	const characters = loadCharacters(id);
	return { script, characters, layout: resolveLayout(script, characters) };
}
