// The case mode chosen for each cased script, remembered in localStorage.
// Browser only: call these from event handlers or `onMount`, never while prerendering.
import { defaultCaseMode, isCaseMode, type CaseMode } from './quiz.js';

const storageKey = (scriptId: string) => `learnascript:quiz-case:${scriptId}`;

export function loadCaseMode(scriptId: string): CaseMode {
	try {
		const saved = localStorage.getItem(storageKey(scriptId));
		return isCaseMode(saved) ? saved : defaultCaseMode;
	} catch {
		// Storage can be disabled or blocked; the quiz works without it.
		return defaultCaseMode;
	}
}

export function saveCaseMode(scriptId: string, mode: CaseMode): void {
	try {
		localStorage.setItem(storageKey(scriptId), mode);
	} catch {
		// Not remembering the choice is fine.
	}
}
