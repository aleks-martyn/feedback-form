import Handlebars from 'handlebars';
import colorCardRow from './color-card.hbs';
import colorCardsRow from './color-cards.hbs';

export const colorCardTpl = Handlebars.compile(colorCardRow);
export const colorCardsTpl = Handlebars.compile(colorCardsRow);
