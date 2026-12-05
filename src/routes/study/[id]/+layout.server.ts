import { getStudyData } from '#lib/server/scripts.js';
import type { LayoutServerLoad } from './$types';

// Shared by the chart page and the quiz page.
export const load: LayoutServerLoad = ({ params }) => getStudyData(params.id);
