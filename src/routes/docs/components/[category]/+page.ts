import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
import { componentCategoriesBySlug } from '../../../outline-data';

export const load: PageLoad = ({ params }) => {
	const category = componentCategoriesBySlug[params.category];
	if (!category) {
		error(404, `Component category "${params.category}" not found`);
	}
	return { category };
};
