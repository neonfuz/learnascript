/**
 * Light/dark theme. The theme is the `dark` class on `<html>`: an inline script in
 * `src/app.html` sets it before first paint, from the saved choice or else the OS setting.
 * This module keeps it in sync after that and saves the user's explicit choice.
 */

/** localStorage key. Must match the inline script in `src/app.html`. */
export const THEME_STORAGE_KEY = 'theme';

type Theme = 'light' | 'dark';

const darkQuery = '(prefers-color-scheme: dark)';

function readSaved(): Theme | null {
	try {
		const saved = localStorage.getItem(THEME_STORAGE_KEY);
		return saved === 'light' || saved === 'dark' ? saved : null;
	} catch {
		// Storage can be unavailable (privacy settings, sandboxed frames).
		return null;
	}
}

function save(theme: Theme): void {
	try {
		localStorage.setItem(THEME_STORAGE_KEY, theme);
	} catch {
		// The choice then lasts until the page is reloaded.
	}
}

function apply(dark: boolean): void {
	document.documentElement.classList.toggle('dark', dark);
}

class ThemeState {
	/** Whether dark mode is on. Always `false` while prerendering. */
	dark = $state(false);

	/**
	 * Picks up the theme the inline script applied, follows OS changes until the user chooses
	 * a theme, and follows choices made in other tabs. Call once in the browser; returns a
	 * cleanup function.
	 */
	init(): () => void {
		this.dark = document.documentElement.classList.contains('dark');
		const media = matchMedia(darkQuery);
		const sync = () => {
			this.dark = (readSaved() ?? (media.matches ? 'dark' : 'light')) === 'dark';
			apply(this.dark);
		};
		const onStorage = (event: StorageEvent) => {
			if (event.key === THEME_STORAGE_KEY || event.key === null) sync();
		};
		media.addEventListener('change', sync);
		addEventListener('storage', onStorage);
		return () => {
			media.removeEventListener('change', sync);
			removeEventListener('storage', onStorage);
		};
	}

	/** Switches theme and remembers the choice across visits. */
	toggle(): void {
		this.dark = !this.dark;
		apply(this.dark);
		save(this.dark ? 'dark' : 'light');
	}
}

export const theme = new ThemeState();
