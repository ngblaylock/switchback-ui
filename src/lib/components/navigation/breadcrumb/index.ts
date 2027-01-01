import BreadcrumbRoot from './Breadcrumb.svelte';
import BreadcrumbItem from './BreadcrumbItem.svelte';

export const Breadcrumb = Object.assign(BreadcrumbRoot, {
  Item: BreadcrumbItem
});
