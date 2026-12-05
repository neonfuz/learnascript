export class ChartSelection {
	selected = $state.raw<readonly string[]>([]);
	previewed = $state<string | null>(null);

	/** On touch screens the last selected character stays visible between taps. */
	readonly shown = $derived(this.previewed ?? this.selected.at(-1) ?? null);

	constructor(selected: readonly string[] = []) {
		this.selected = selected;
	}

	preview(glyph: string): void {
		this.previewed = glyph;
	}

	endPreview(glyph: string): void {
		if (this.previewed === glyph) this.previewed = null;
	}

	toggle(glyph: string): void {
		this.selected = this.selected.includes(glyph)
			? this.selected.filter((selected) => selected !== glyph)
			: [...this.selected, glyph];
	}
}
