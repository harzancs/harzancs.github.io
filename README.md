# Harzan Chatchawan — Profile

Static profile site served by GitHub Pages.

| Path | Content |
| --- | --- |
| `src/sections/` | One file per page section: its content and layout |
| `src/components/` | Reusable pieces: project card, job card, skill group and so on |
| `src/layout.js` | Page shell and section order |
| `src/build.js` | Assembles everything into `index.html` |
| `src/input.css` | Tailwind theme and component classes |
| `assets/main.js` | Portfolio filter, language toggle, image viewer |
| `index.html`, `assets/style.css` | Generated. Do not edit by hand, but do commit them |

Edit content in `src/`, run `npm run build`, then commit.

```sh
npm install
npm run dev     # rebuild while editing
npm run build   # build index.html and CSS for publishing
npm run format  # format source files
```
