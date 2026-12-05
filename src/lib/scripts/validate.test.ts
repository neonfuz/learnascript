import { describe, expect, it } from 'vitest';
import type { Character, Layout, Script } from '#lib/scripts/types.js';
import { validateScript } from '#lib/scripts/validate.js';

const uncased: Script = {
	id: 'test',
	name: 'Test',
	lang: 'und',
	dir: 'ltr',
	cased: false,
	status: 'ready'
};
const cased: Script = { ...uncased, cased: true };

/** A single-row layout holding every glyph of `characters`, like the default one. */
function rowOf(characters: readonly Character[]): Layout {
	return [{ rows: [characters.flatMap((c) => (c.lower ? [c.char, c.lower] : [c.char]))] }];
}

function validate(script: Script, characters: Character[], layout = rowOf(characters)) {
	return validateScript(script, characters, layout);
}

describe('validateScript', () => {
	it('accepts valid data', () => {
		const characters = [
			{ char: 'ก', roman: 'k' },
			{ char: 'อ', roman: "'" },
			{ char: 'ข', roman: 'kh' },
			{ char: 'ฃ', roman: 'kh' }
		];
		expect(validate(uncased, characters)).toEqual([]);
		expect(
			validate(cased, [
				{ char: 'Ъ', lower: 'ъ', roman: '"' },
				{ char: 'Щ', lower: 'щ', roman: 'shch' }
			])
		).toEqual([]);
	});

	it('accepts null layout cells', () => {
		const characters = [{ char: 'あ', roman: 'a' }];
		expect(validate(uncased, characters, [{ grid: true, rows: [['あ', null]] }])).toEqual([]);
	});

	it('rejects empty data', () => {
		expect(validate(uncased, [])).toEqual(['test has no characters.']);
	});

	it('rejects an empty char or roman', () => {
		expect(
			validate(
				uncased,
				[
					{ char: '', roman: 'a' },
					{ char: 'อ', roman: '' }
				],
				[{ rows: [['อ']] }]
			)
		).toEqual(['Row 1 has an empty char.', 'Row 2 (อ) has an empty roman.']);
	});

	it.each([
		['ʹ', 'non-ASCII'],
		['ā', 'a diacritic'],
		['Th', 'uppercase'],
		['k h', 'a space'],
		[' k', 'leading whitespace'],
		['k\t', 'a tab']
	])('rejects the roman "%s" (%s)', (roman) => {
		expect(validate(uncased, [{ char: 'ก', roman }])).toEqual([
			`Row 1 (ก) has roman "${roman}", which isn't lowercase printable ASCII without spaces.`
		]);
	});

	it('accepts punctuation and digits in roman', () => {
		for (const roman of ["'", '"', "9'", 'ts_ej', '7']) {
			expect(validate(uncased, [{ char: 'ก', roman }])).toEqual([]);
		}
	});

	it('requires lower in every row of a cased script', () => {
		expect(
			validate(cased, [
				{ char: 'А', lower: 'а', roman: 'a' },
				{ char: 'Б', roman: 'b' }
			])
		).toEqual(['Row 2 (Б) has no lower, but test is cased.']);
	});

	it('rejects lower in an uncased script', () => {
		expect(validate(uncased, [{ char: 'А', lower: 'а', roman: 'a' }])).toEqual([
			"Row 1 (А) has a lower, but test isn't cased."
		]);
	});

	it('rejects a lower equal to its char', () => {
		expect(validate(cased, [{ char: 'А', lower: 'А', roman: 'a' }], [{ rows: [['А']] }])).toEqual([
			"Row 1 (А) has a lower that's the same as its char."
		]);
	});

	it('rejects a char listed twice', () => {
		const characters = [
			{ char: 'ก', roman: 'k' },
			{ char: 'ข', roman: 'kh' },
			{ char: 'ก', roman: 'g' }
		];
		expect(validate(uncased, characters, [{ rows: [['ก', 'ข']] }])).toEqual([
			'"ก" appears in rows 1, 3.'
		]);
	});

	it("rejects a glyph that is one row's char and another row's lower", () => {
		const characters = [
			{ char: 'Σ', lower: 'σ', roman: 's' },
			{ char: 'ς', lower: 'Σ', roman: 's' }
		];
		expect(validate(cased, characters, [{ rows: [['Σ', 'σ', 'ς']] }])).toEqual([
			'"Σ" appears in rows 1, 2.'
		]);
	});

	it('rejects layout cells that are not in the data', () => {
		const characters = [{ char: 'ก', roman: 'k' }];
		expect(validate(uncased, characters, [{ rows: [['ก', 'ข', '']] }])).toEqual([
			'The layout has "ข", which isn\'t in the data.',
			'The layout has "", which isn\'t in the data.'
		]);
	});

	it('rejects glyphs missing from the layout', () => {
		const characters = [
			{ char: 'А', lower: 'а', roman: 'a' },
			{ char: 'Б', lower: 'б', roman: 'b' }
		];
		expect(validate(cased, characters, [{ rows: [['А', 'Б', 'а']] }])).toEqual([
			'"б" is missing from the layout.'
		]);
	});

	it('rejects glyphs shown more than once, across sections too', () => {
		const characters = [
			{ char: 'ㄱ', roman: 'g' },
			{ char: 'ㄴ', roman: 'n' }
		];
		const layout: Layout = [{ rows: [['ㄱ', 'ㄴ']] }, { title: 'Again', rows: [['ㄱ']] }];
		expect(validate(uncased, characters, layout)).toEqual(['"ㄱ" appears 2 times in the layout.']);
	});
});
