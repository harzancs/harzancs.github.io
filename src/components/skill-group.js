const chip = ({ name, icon }) =>
  `<li class="chip"><img src="images/icon/skills/${icon}.svg" alt="" width="16" height="16">${name}</li>`;

export const skillGroup = ({ title, skills }) => `
  <article class="card">
    <h3 class="name">${title}</h3>
    <ul class="chips">${skills.map(chip).join('')}</ul>
  </article>`;
