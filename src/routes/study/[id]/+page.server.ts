import { readyScripts } from '#lib/scripts/registry.js';
import type { EntryGenerator } from './$types';

export const entries: EntryGenerator = () => readyScripts.map(({ id }) => ({ id }));
