import AccordionRoot from './Accordion.svelte';
import AccordionItem from './AccordionItem.svelte';
import AccordionPanel from './AccordionPanel.svelte';
import AccordionTrigger from './AccordionTrigger.svelte';

export const Accordion = Object.assign(AccordionRoot, {
  Item: AccordionItem,
  Panel: AccordionPanel,
  Trigger: AccordionTrigger
});
