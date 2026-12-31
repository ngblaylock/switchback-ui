import CardRoot from './Card.svelte';
import CardBody from './CardBody.svelte';
import CardFooter from './CardFooter.svelte';
import CardHeader from './CardHeader.svelte';
import CardMedia from './CardMedia.svelte';

export const Card = Object.assign(CardRoot, {
  Body: CardBody,
  Footer: CardFooter,
  Header: CardHeader,
  Media: CardMedia
});
