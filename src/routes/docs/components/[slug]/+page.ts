import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
import { componentsBySlug } from '../../navigation';

export const load: PageLoad = ({ params }) => {
  const component = componentsBySlug[params.slug];
  if (!component) {
    error(404, `Component "${params.slug}" not found`);
  }
  return { component };
};
