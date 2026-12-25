export const educationCard = ({ year, gpax, title, school, schoolThai }) => `
  <article class="card">
    <div class="flex items-center justify-between gap-3">
      <span class="date">${year}</span>
      <span class="text-sm text-slate-500">GPAX <b class="text-2xl text-slate-900">${gpax}</b></span>
    </div>
    <h3 class="mt-4 text-lg font-semibold text-slate-900">${title}</h3>
    <p class="mt-1 text-sm font-medium text-sky-700">${school}</p>
    <p class="desc mt-1">${schoolThai}</p>
  </article>`;
