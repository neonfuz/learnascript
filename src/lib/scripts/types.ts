/** One character of a script: a row of `src/lib/scripts/data/<id>.csv`. */
export interface Character {
	/** The character as written; the uppercase form in cased scripts. */
	char: string;
	/** The lowercase form. Only cased scripts have one. */
	lower?: string;
	/** What the learner types for it: lowercase ASCII such as `ka`, `sh`, or `9'`. */
	roman: string;
	/** IPA transcription. Kept in the data for later; the UI doesn't show it. */
	ipa?: string;
}

/** A chart cell: a glyph from the script's data (either case of a cased script), or `null` for an empty slot. */
export type Cell = string | null;

/** One block of a chart, such as the Hangul "Double Consonants". */
export interface LayoutSection {
	/** Heading shown above the section. */
	title?: string;
	/** Rows of cells, each on its own line. A row too wide for the screen wraps, unless `grid` is set. */
	rows: Cell[][];
	/**
	 * Keep cells aligned in columns, with `null` cells holding their place (the kana table).
	 * A grid is shown transposed on narrow screens so its cells stay large enough to tap, and
	 * keyboard and screen-reader order runs column by column (the kana table's gojūon order).
	 */
	grid?: boolean;
}

/** How a script's chart arranges its characters. */
export type Layout = LayoutSection[];

export interface Script {
	/** URL segment and data file name: `/study/<id>`, `data/<id>.csv`. */
	id: string;
	/** Display name, e.g. `Hiragana (Japanese)`. */
	name: string;
	/** BCP 47 tag for text in this script, used as its `lang` attribute (font choice, screen readers). */
	lang: string;
	/** Writing direction. */
	dir: 'ltr' | 'rtl';
	/** Whether the script has upper and lower case. If so, its data has a `lower` column. */
	cased: boolean;
	/** `planned` scripts are listed on the home page without a link and have no data yet. */
	status: 'ready' | 'planned';
	/**
	 * Chart arrangement. Without one, cased scripts get the uppercase letters above the lowercase
	 * ones and other scripts a single row, both in data order.
	 */
	layout?: Layout;
}
