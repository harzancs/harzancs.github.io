// Renders the same element once per language; main.js shows one of them.
export const bilingual = (tag, className, { en, th }) => {
  const cls = className ? ` class="${className}"` : '';
  return (
    `<${tag}${cls} data-lang="en" lang="en">${en}</${tag}>` +
    `<${tag}${cls} data-lang="th" lang="th" hidden>${th}</${tag}>`
  );
};
