import { layouts } from '#lib/scripts/layouts.js';
import type { Script } from '#lib/scripts/types.js';

/** Every script on the site, in the order the home page lists them. */
export const scripts: readonly Script[] = [
	{
		id: 'arabic',
		name: 'Arabic (Arabic)',
		lang: 'ar',
		dir: 'rtl',
		cased: false,
		status: 'ready',
		layout: layouts.arabic
	},
	{
		id: 'armenian',
		name: 'Armenian (Armenian)',
		lang: 'hy',
		dir: 'ltr',
		cased: true,
		status: 'ready'
	},
	{
		id: 'bopomofo',
		name: 'Bopomofo (Chinese)',
		lang: 'zh-TW',
		dir: 'ltr',
		cased: false,
		status: 'ready',
		layout: layouts.bopomofo
	},
	{
		id: 'russian',
		name: 'Cyrillic (Russian)',
		lang: 'ru',
		dir: 'ltr',
		cased: true,
		status: 'ready'
	},
	{
		id: 'hindi',
		name: 'Devanagari (Hindi)',
		lang: 'hi',
		dir: 'ltr',
		cased: false,
		status: 'ready',
		layout: layouts.hindi
	},
	{
		id: 'georgian',
		name: 'Georgian (Mkhedruli)',
		lang: 'ka',
		dir: 'ltr',
		cased: false,
		status: 'ready',
		layout: layouts.georgian
	},
	{ id: 'greek', name: 'Greek (Greek)', lang: 'el', dir: 'ltr', cased: true, status: 'ready' },
	{
		id: 'hangul',
		name: 'Hangul (Korean)',
		lang: 'ko',
		dir: 'ltr',
		cased: false,
		status: 'ready',
		layout: layouts.hangul
	},
	{
		id: 'hebrew',
		name: 'Hebrew (Hebrew)',
		lang: 'he',
		dir: 'rtl',
		cased: false,
		status: 'ready',
		layout: layouts.hebrew
	},
	{
		id: 'hiragana',
		name: 'Hiragana (Japanese)',
		lang: 'ja',
		dir: 'ltr',
		cased: false,
		status: 'ready',
		layout: layouts.hiragana
	},
	{
		id: 'katakana',
		name: 'Katakana (Japanese)',
		lang: 'ja',
		dir: 'ltr',
		cased: false,
		status: 'ready',
		layout: layouts.katakana
	},
	{
		id: 'thai',
		name: 'Thai (Thai)',
		lang: 'th',
		dir: 'ltr',
		cased: false,
		status: 'ready',
		layout: layouts.thai
	}
];

/** Scripts that have data and study pages. */
export const readyScripts: readonly Script[] = scripts.filter(
	(script) => script.status === 'ready'
);

export function getScript(id: string): Script | undefined {
	return scripts.find((script) => script.id === id);
}
