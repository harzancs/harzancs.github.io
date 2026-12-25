const attr = (text) => text.replaceAll('"', '&quot;');

const screenshots = (title, images) => `
  <div class="shots">${images
    .map((src, index) => {
      const label = `${attr(title)} ${index + 1}`;
      return `<button type="button" data-zoom aria-label="ดูรูป ${label}"><img src="${src}" alt="${label}" loading="lazy"></button>`;
    })
    .join('')}</div>`;

// Used when a project has no screenshots
const cover = ({ label, image, alt = '', size, className, lazy }) => `
  <div class="cover">
    <img src="${image}" alt="${alt}" width="${size}" height="${size}" class="${className}"${lazy ? ' loading="lazy"' : ''}>
    <span class="text-2xl font-bold">${label}</span>
  </div>`;

const linkButton = ({ label, url }) =>
  `<a class="btn-sm" href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;

export const projectCard = ({ title, category, images, placeholder, description, meta, links }) => `
  <article class="project"${category ? ` data-cat="${category}"` : ''}>
    ${placeholder ? cover(placeholder) : screenshots(title, images)}
    <div class="body">
      <h3 class="name">${title}</h3>
      ${description ? `<p class="desc">${description}</p>` : ''}
      <p class="meta">${meta}</p>
      ${links ? `<div class="links">${links.map(linkButton).join(' ')}</div>` : ''}
    </div>
  </article>`;
