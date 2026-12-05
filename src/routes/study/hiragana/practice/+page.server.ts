import { getStudyData } from '#lib/server/scripts.js';
import { hiraganaVowels } from '#lib/quiz/hiragana.js';

export const load = () => {
	const { script, characters } = getStudyData('hiragana');
	return { script, characters: characters.filter(({ char }) => hiraganaVowels.includes(char)) };
};
