import { writable } from 'svelte/store';

export const dark = writable(false);

// Pronunciation speed preference (0.5 to 2.0, default 1.0)
const storedRate = typeof localStorage !== 'undefined' ? localStorage.getItem('pronunciationRate') : null;
export const pronunciationRate = writable(storedRate ? parseFloat(storedRate) : 1.0);
pronunciationRate.subscribe(rate => {
    if (typeof localStorage !== 'undefined') {
        localStorage.setItem('pronunciationRate', rate.toString());
    }
});
