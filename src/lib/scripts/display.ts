/** Combining marks (Unicode category M), such as Thai vowel signs, need a base letter to be visible. */
const combiningMark = /^\p{M}/u;

/** Text to show for a glyph: a combining mark is drawn on a dotted circle (◌ิ) so it's visible alone. */
export function displayGlyph(glyph: string): string {
	return combiningMark.test(glyph) ? `◌${glyph}` : glyph;
}
