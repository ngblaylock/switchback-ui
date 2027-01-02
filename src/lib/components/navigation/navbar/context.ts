import { getContext, setContext } from 'svelte';

export interface NavbarContext {
  readonly close: () => void;
  readonly collapseId: string;
  readonly open: boolean;
  readonly registerCollapseId: (id: string | undefined) => void;
  readonly registerToggler: (el: HTMLButtonElement | null) => void;
  readonly toggle: () => void;
}

const NAVBAR_CONTEXT_KEY = Symbol('switchback:navbar');

export function setNavbarContext(context: NavbarContext): void {
  setContext(NAVBAR_CONTEXT_KEY, context);
}

export function getNavbarContext(): NavbarContext | undefined {
  return getContext<NavbarContext | undefined>(NAVBAR_CONTEXT_KEY);
}
