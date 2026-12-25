const links = [
  {
    label: 'About',
    href: '#about',
  },
  {
    label: 'Skills',
    href: '#skills',
  },
  {
    label: 'Experience',
    href: '#experience',
  },
  {
    label: 'Education',
    href: '#education',
  },
  {
    label: 'Portfolio',
    href: '#portfolio',
  },
  {
    label: 'Competition',
    href: '#competition',
  },
  {
    label: 'Activity',
    href: '#activity',
  },
];

export const header = () => `
  <header class="sticky top-0 z-20 border-b border-slate-200 bg-white/85 backdrop-blur">
    <nav class="wrap flex h-16 items-center gap-4" aria-label="Main">
      <a href="#top" class="shrink-0 font-bold text-slate-900">Harzan<span class="text-sky-500">.</span></a>
      <ul class="flex min-w-0 flex-1 gap-1 overflow-x-auto text-sm font-medium text-slate-600 lg:justify-end">
        ${links.map(({ label, href }) => `<li><a class="nav-link" href="${href}">${label}</a></li>`).join('')}
      </ul>
    </nav>
  </header>`;
