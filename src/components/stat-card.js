import { bilingual } from './bilingual.js';

export const statCard = ({ value, label }) => `
  <li class="card flex flex-col justify-center">
    <span class="text-2xl font-bold text-sky-700 2xl:text-3xl">${value}</span>
    ${bilingual('span', 'desc mt-2', label)}
  </li>`;
