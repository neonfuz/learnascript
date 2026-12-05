import Papa from 'papaparse';
import { error } from '@sveltejs/kit';
import { getScript } from '#lib/scripts/registry.js';
import { resolveLayout } from '#lib/scripts/resolve.js';
import type { Character, Layout, Script } from '#lib/scripts/types.js';
import { validateScript } from '#lib/scripts/validate.js';

// Bundled at build time; the pages are prerendered, so none of this reaches the browser.
const csvFiles = import.meta.glob<string>('/src/lib/scripts/data/*.csv', {
	query: '?raw',
	import: 'default',
	eager: true
});

/** Ids of the scripts that have a data file. */
export const dataIds: readonly string[] = Object.keys(csvFiles).map((path) =>
	path.replace(/^.*\/(.*)\.csv$/, '$1')
);

const requiredColumns = ['char', 'roman'];
const knownColumns = new Set([...requiredColumns, 'lower', 'ipa']);

/** Parses `src/lib/scripts/data/<id>.csv`. Throws if the file is missing or malformed. */
export function loadCharacters(id: string): Character[] {
	const csv = csvFiles[`/src/lib/scripts/data/${id}.csv`];
	if (csv === undefined) throw new Error(`No data file for script "${id}"`);

	const { data, errors, meta } = Papa.parse<Record<string, string | undefined>>(csv, {
		header: true,
		skipEmptyLines: 'greedy',
		transform: (value) => value.trim()
	});
	if (errors.length > 0) {
		const [first] = errors;
		throw new Error(`data/${id}.csv, row ${first.row ?? '?'}: ${first.message}`);
	}
	const columns = meta.fields ?? [];
	const missing = requiredColumns.filter((column) => !columns.includes(column));
	const unknown = columns.filter((column) => !knownColumns.has(column));
	if (missing.length > 0 || unknown.length > 0) {
		throw new Error(
			`data/${id}.csv has columns ${columns.join(',')}; expected char,[lower,]roman,ipa`
		);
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

/**
 * Everything the `/study/<id>` pages need. 404s for unknown and planned scripts, and throws if the
 * data or layout breaks a rule in `#lib/scripts/validate.ts`, which fails the build.
 */
export function getStudyData(id: string): StudyData {
	const script = getScript(id);
	if (script?.status !== 'ready') error(404, 'There is no script with that name.');
	const characters = loadCharacters(id);
	const layout = resolveLayout(script, characters);
	const problems = validateScript(script, characters, layout);
	if (problems.length > 0) {
		throw new Error(
			`Invalid data for script "${id}" (data/${id}.csv or its layout):\n${problems.map((p) => `  - ${p}`).join('\n')}`
		);
	}
	return { script, characters, layout };
}
