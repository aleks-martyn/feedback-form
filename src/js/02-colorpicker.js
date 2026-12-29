import colorCardTpl from '../templates/color-card.hbs';
import colors from './colors.json';
import '../css/colorpicker.scss';

console.log(colors);
console.log(colorCardTpl(colors[0]));
