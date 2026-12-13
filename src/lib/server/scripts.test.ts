import { isHttpError } from '@sveltejs/kit';
import { describe, expect, it } from 'vitest';
import { readyScripts, scripts } from '#lib/scripts/registry.js';
import { resolveLayout } from '#lib/scripts/resolve.js';
import { validateScript } from '#lib/scripts/validate.js';
import { dataIds, getStudyData, loadCharacters } from '#lib/server/scripts.js';

function statusOf(load: () => unknown): number | string {
	try {
		load();
	} catch (e) {
		return isHttpError(e) ? e.status : String(e);
	}
	return 'no error';
}

const readyIds = readyScripts.map((script) => script.id);

describe('registry', () => {
	it('has unique ids', () => {
		const ids = scripts.map((script) => script.id);
		expect(new Set(ids).size).toBe(ids.length);
	});

	it('has a data file for every ready script', () => {
		expect(readyIds.filter((id) => !dataIds.includes(id))).toEqual([]);
	});

	it('has no data file for planned scripts', () => {
		const planned = scripts.filter((script) => script.status === 'planned');
		expect(planned.map((script) => script.id).filter((id) => dataIds.includes(id))).toEqual([]);
	});

	it('has a script for every data file', () => {
		expect(dataIds.filter((id) => !readyIds.includes(id))).toEqual([]);
	});
});

describe('script data', () => {
	it.each(readyScripts)('$id is valid', (script) => {
		const characters = loadCharacters(script.id);
		expect(validateScript(script, characters, resolveLayout(script, characters))).toEqual([]);
	});

	it('keeps Hebrew final forms paired with their regular readings', () => {
		const readings = new Map(loadCharacters('hebrew').map(({ char, roman }) => [char, roman]));
		for (const [index, final] of [...'ךםןףץ'].entries()) {
			const regular = readings.get('כמנפצ'[index]);
			expect(regular).toBeDefined();
			expect(readings.get(final)).toBe(regular);
		}
	});

	it('pairs Hindi vowel signs with their independent vowel readings', () => {
		const readings = new Map(loadCharacters('hindi').map(({ char, roman }) => [char, roman]));
		// The inherent vowel अ has no corresponding sign.
		const vowels = [...'आइईउऊऋएऐओऔ'];
		const signs = [...'ािीुूृेैोौ'];
		expect(signs.map((sign) => readings.get(sign))).toEqual(
			vowels.map((vowel) => readings.get(vowel))
		);
	});

	it('has all 44 Thai consonants in their classes, then the vowels', () => {
		const thai = getStudyData('thai');
		const sections = thai.layout.map((section) => [section.title, section.rows.flat().length]);
		expect(sections).toEqual([
			['Middle Class (อักษรกลาง)', 9],
			['High Class (อักษรสูง)', 11],
			['Low Class (อักษรต่ำ)', 24],
			['Vowels (สระ)', 15]
		]);
		// The data lists the characters in chart order.
		expect(thai.characters.map((c) => c.char)).toEqual(thai.layout.flatMap((s) => s.rows.flat()));
	});

	it('reads quoted and punctuation romanizations', () => {
		const roman = (id: string, char: string) =>
			loadCharacters(id).find((c) => c.char === char)?.roman;
		expect(roman('russian', 'Ъ')).toBe('"');
		expect(roman('russian', 'Ь')).toBe("'");
		expect(roman('georgian', 'წ')).toBe("ts'");
		expect(roman('thai', 'อ')).toBe("'");
	});
});

describe('loadCharacters', () => {
	it.each(readyIds)('parses data/%s.csv', (id) => {
		const characters = loadCharacters(id);
		expect(characters.length).toBeGreaterThan(0);
		expect(characters.filter((c) => c.char === '')).toEqual([]);
	});

	it('throws for a missing data file', () => {
		expect(() => loadCharacters('klingon')).toThrow('No data file for script "klingon"');
	});
});

describe('getStudyData', () => {
	it.each(readyIds)('loads %s', (id) => {
		const { script, characters, layout } = getStudyData(id);
		expect(script.id).toBe(id);
		expect(characters.length).toBeGreaterThan(0);
		expect(layout.length).toBeGreaterThan(0);
	});

	it('404s for unknown scripts', () => {
		expect(statusOf(() => getStudyData('klingon'))).toBe(404);
	});

	for (const script of scripts.filter((script) => script.status === 'planned')) {
		it(`404s for planned script ${script.id}`, () => {
			expect(statusOf(() => getStudyData(script.id))).toBe(404);
		});
	}
});
