import colors from './colors.json';
import '../css/colorpicker.scss';
import { colorCardTpl } from '../templates/index.js';

console.log(colorCardTpl(colors[0]));
