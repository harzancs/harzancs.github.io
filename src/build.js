import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import * as prettier from 'prettier';
import { layout } from './layout.js';

const output = new URL('../index.html', import.meta.url);

// Adds a content hash to an asset URL, so browsers never pair new HTML with a cached old file
const versioned = (html, path) => {
  const content = readFileSync(new URL(`../${path}`, import.meta.url));
  const hash = createHash('sha256').update(content).digest('hex').slice(0, 8);
  return html.replace(`"${path}"`, `"${path}?v=${hash}"`);
};

const html = ['assets/style.css', 'assets/main.js'].reduce(versioned, layout());
const options = await prettier.resolveConfig(output);
writeFileSync(output, await prettier.format(html, { ...options, parser: 'html' }));
console.log('Built index.html');
