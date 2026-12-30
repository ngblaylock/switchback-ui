import { getContext, hasContext, setContext } from 'svelte';

export interface TocItem {
  id: string;
  label: string;
}

const TOC_CONTEXT_KEY = Symbol('switchback-docs-toc');

class TocState {
  items = $state<TocItem[]>([]);

  set(next: TocItem[]) {
    this.items = next;
  }
}

/** Creates an SSR-safe per-request TOC context inside the docs layout. */
export function createTocContext(): TocState {
  const state = new TocState();
  setContext(TOC_CONTEXT_KEY, state);
  return state;
}

/** Updates the active page's TOC entries in the enclosing docs layout context. */
export function setTocItems(next: TocItem[]): void {
  if (hasContext(TOC_CONTEXT_KEY)) {
    getContext<TocState>(TOC_CONTEXT_KEY).set(next);
  }
}
