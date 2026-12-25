import { writeFileSync } from 'node:fs';
import * as prettier from 'prettier';
import { layout } from './layout.js';

const output = new URL('../index.html', import.meta.url);
const options = await prettier.resolveConfig(output);
writeFileSync(output, await prettier.format(layout(), { ...options, parser: 'html' }));
console.log('Built index.html');
