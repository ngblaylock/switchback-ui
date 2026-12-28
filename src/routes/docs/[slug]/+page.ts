import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
import { docsPages } from '../../outline-data';

export const load: PageLoad = ({ params }) => {
	const spec = docsPages[params.slug];
	if (!spec) {
		error(404, `Docs outline page "${params.slug}" not found`);
	}
	return { spec };
};
