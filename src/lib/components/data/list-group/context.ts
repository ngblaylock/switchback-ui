import { getContext, setContext } from 'svelte';

export interface ListGroupContext {
  readonly isListContainer: boolean;
}

const LIST_GROUP_CONTEXT_KEY = Symbol('switchback-list-group');

export function setListGroupContext(context: ListGroupContext): void {
  setContext(LIST_GROUP_CONTEXT_KEY, context);
}

export function getListGroupContext(): ListGroupContext | undefined {
  return getContext<ListGroupContext | undefined>(LIST_GROUP_CONTEXT_KEY);
}
