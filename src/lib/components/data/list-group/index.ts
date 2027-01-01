import ListGroupRoot from './ListGroup.svelte';
import ListGroupDivider from './ListGroupDivider.svelte';
import ListGroupHeader from './ListGroupHeader.svelte';
import ListGroupItem from './ListGroupItem.svelte';

export const ListGroup = Object.assign(ListGroupRoot, {
  Divider: ListGroupDivider,
  Header: ListGroupHeader,
  Item: ListGroupItem
});
