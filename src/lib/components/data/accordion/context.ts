import { getContext, setContext } from 'svelte';
import type { IconSource } from '../../../types/icon.js';

export interface AccordionContext {
  readonly expandedIcon: IconSource | undefined;
  readonly icon: IconSource | null;
  readonly id: string;
  readonly registerItem: (id: string, close: () => void) => () => void;
  readonly registerTrigger: (id: string, el: HTMLButtonElement | null) => void;
  readonly single: boolean;
  readonly moveFocus: (fromId: string, direction: 'next' | 'prev' | 'first' | 'last') => void;
  readonly notifyOpen: (id: string) => void;
}

export interface AccordionItemContext {
  readonly disabled: boolean;
  readonly id: string;
  readonly open: boolean;
  readonly panelId: string;
  readonly triggerId: string;
  readonly toggle: () => void;
}

const ACCORDION_CONTEXT_KEY = Symbol('switchback:accordion');
const ACCORDION_ITEM_CONTEXT_KEY = Symbol('switchback:accordion-item');

export function setAccordionContext(context: AccordionContext): void {
  setContext(ACCORDION_CONTEXT_KEY, context);
}

export function getAccordionContext(): AccordionContext | undefined {
  return getContext<AccordionContext | undefined>(ACCORDION_CONTEXT_KEY);
}

export function setAccordionItemContext(context: AccordionItemContext): void {
  setContext(ACCORDION_ITEM_CONTEXT_KEY, context);
}

export function getAccordionItemContext(): AccordionItemContext | undefined {
  return getContext<AccordionItemContext | undefined>(ACCORDION_ITEM_CONTEXT_KEY);
}
