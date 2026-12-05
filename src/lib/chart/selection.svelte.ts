/**
 * Which chart cell the info panel shows. Hovering (primary mouse pointer) or keyboard-focusing
 * a cell previews it, whichever happened last; clicking pins it until it's clicked again or
 * Escape is pressed. While a cell is pinned, previews don't change what's shown.
 */
export class ChartSelection {
	/** Glyph last hovered or focused, until the pointer leaves it or it loses focus. */
	previewed = $state<string | null>(null);
	/** Glyph pinned by a click or tap. */
	pinned = $state<string | null>(null);

	/** The glyph to show: the pinned one, otherwise the previewed one. */
	readonly shown = $derived(this.pinned ?? this.previewed);

	preview(glyph: string): void {
		this.previewed = glyph;
	}

	/** Ends the preview of `glyph`, unless another glyph has been previewed since. */
	endPreview(glyph: string): void {
		if (this.previewed === glyph) this.previewed = null;
	}

	/** Pins `glyph`, or unpins it if it's already pinned. */
	togglePin(glyph: string): void {
		this.pinned = this.pinned === glyph ? null : glyph;
	}

	clear(): void {
		this.previewed = null;
		this.pinned = null;
	}
}
