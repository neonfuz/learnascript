import { isHttpError } from '@sveltejs/kit';
import { describe, expect, it } from 'vitest';
import { readyScripts, scripts } from '#lib/scripts/registry.js';
import { getStudyData, loadCharacters } from '#lib/server/scripts.js';

function statusOf(load: () => unknown): number | string {
	try {
		load();
	} catch (e) {
		return isHttpError(e) ? e.status : String(e);
	}
	return 'no error';
}

describe('loadCharacters', () => {
	it.each(readyScripts.map((script) => script.id))('parses data/%s.csv', (id) => {
		const characters = loadCharacters(id);
		expect(characters.length).toBeGreaterThan(0);
		expect(characters.filter((c) => c.char === '')).toEqual([]);
	});
});

describe('getStudyData', () => {
	it('404s for unknown scripts', () => {
		expect(statusOf(() => getStudyData('klingon'))).toBe(404);
	});

	it('404s for planned scripts', () => {
		const planned = scripts.filter((script) => script.status === 'planned');
		expect(planned.length).toBeGreaterThan(0);
		for (const script of planned) expect(statusOf(() => getStudyData(script.id))).toBe(404);
	});
});
