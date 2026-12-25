// Renders the same element once per language; main.js shows one of them.
const bilingual = (tag, className, { en, th }) => {
  const cls = className ? ` class="${className}"` : '';
  return (
    `<${tag}${cls} data-lang="en" lang="en">${en}</${tag}>` +
    `<${tag}${cls} data-lang="th" lang="th" hidden>${th}</${tag}>`
  );
};

// role, client and points are optional
export const jobCard = ({ period, title, role, company, client, points }) => `
  <li class="job">
    <div class="card">
      ${bilingual('span', 'date', period)}
      <h3 class="job-title">${title}</h3>
      ${role ? `<p class="text-sm font-medium text-slate-700">${role}</p>` : ''}
      <p class="${role ? 'mt-2 ' : ''}job-company">${company}</p>
      ${client ? bilingual('p', 'job-client', client) : ''}
      ${points ? `<ul class="desc job-points">${points.map((point) => bilingual('li', '', point)).join('')}</ul>` : ''}
    </div>
  </li>`;
