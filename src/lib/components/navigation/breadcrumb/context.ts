import type { Snippet } from 'svelte';
import { getContext, setContext } from 'svelte';

export interface BreadcrumbContext {
  readonly separator: Snippet | string;
}

const BREADCRUMB_CONTEXT_KEY = Symbol('switchback:breadcrumb');

export function setBreadcrumbContext(context: BreadcrumbContext): void {
  setContext(BREADCRUMB_CONTEXT_KEY, context);
}

export function getBreadcrumbContext(): BreadcrumbContext | undefined {
  return getContext<BreadcrumbContext | undefined>(BREADCRUMB_CONTEXT_KEY);
}
