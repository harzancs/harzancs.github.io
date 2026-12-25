import { socialLink } from '../components/social-link.js';

const facts = [
  {
    label: 'Born',
    value: 'December 19, 1997',
  },
  {
    label: 'Email',
    value: '<a class="hover:text-sky-400" href="mailto:arzan.zan9@gmail.com">arzan.zan9@gmail.com</a>',
  },
  {
    label: 'Religion',
    value: 'Islam',
  },
  {
    label: 'Phone',
    value: '<a class="hover:text-sky-400" href="tel:+66874233587">087-423-3587</a>',
  },
  {
    label: 'Location',
    value: 'Bang Khen, Bangkok 10220',
  },
];

const socials = [
  {
    label: 'GitHub',
    url: 'https://github.com/harzancs',
    icon: '<svg viewBox="0 0 24 24" class="size-5" fill="currentColor" aria-hidden="true"> <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-4.9 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.5 9.5 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.8-2.3 4.7-4.6 4.9.4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2Z" ></path></svg>',
  },
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/harzancs/',
    icon: '<svg viewBox="0 0 24 24" class="size-5" fill="currentColor" aria-hidden="true"> <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6c.6-1 1.9-1.9 3.7-1.9 3.2 0 4 2 4 4.9V21h-4v-6c0-1.4 0-3-1.9-3s-2.1 1.4-2.1 2.9V21h-4V9.5h.5Z" ></path></svg>',
  },
  {
    label: 'Instagram',
    url: 'https://www.instagram.com/_____zan_____/',
    icon: '<svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" > <rect x="3" y="3" width="18" height="18" rx="5" ></rect> <circle cx="12" cy="12" r="4" ></circle> <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" ></circle></svg>',
  },
  {
    label: 'Facebook',
    url: 'https://www.facebook.com/harzan.zan.58',
    icon: '<svg viewBox="0 0 24 24" class="size-5" fill="currentColor" aria-hidden="true"> <path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.6 1.6-1.6h1.7V4.3c-.3 0-1.300-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.4H7.6V14h2.7v8h3.2Z" ></path></svg>',
  },
  {
    label: 'X (Twitter)',
    url: 'https://twitter.com/zan_develop',
    icon: '<svg viewBox="0 0 24 24" class="size-5" fill="currentColor" aria-hidden="true"> <path d="M17.5 3h3.100l-6.800 7.700L21.800 21h-6.300l-4.900-6.400L5 21H1.900l7.200-8.300L1.500 3h6.400l4.400 5.900L17.5 3Zm-1.1 16.200h1.700L7 4.700H5.100l11.3 14.500Z" ></path></svg>',
  },
];

const fact = ({ label, value }) => `
  <div><dt class="inline font-semibold text-white">${label}:</dt> <dd class="inline">${value}</dd></div>`;

export const hero = () => `
  <section id="top" class="relative overflow-hidden bg-sky-950 text-white">
      <div class="pointer-events-none absolute -top-32 -right-20 size-96 rounded-full bg-sky-500/25 blur-3xl"></div>
      <div class="pointer-events-none absolute -bottom-40 -left-20 size-96 rounded-full bg-blue-500/25 blur-3xl"></div>
      <div
        class="wrap relative flex flex-col-reverse items-center gap-10 py-16 text-center md:flex-row md:justify-between md:py-24 md:text-left"
      >
        <div>
          <p class="font-medium text-sky-400">สวัสดีครับ 👋</p>
          <h1 class="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">Harzan Chatchawan</h1>
          <p class="mt-3 text-xl text-slate-300">Flutter Developer · 6+ years of experience</p>
          <dl class="mt-6 grid gap-1 text-sm text-slate-300">${facts.map(fact).join('')}</dl>
          <div class="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
            <a
              class="rounded-full bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-sky-300"
              href="images/resume/cv-harzan.pdf"
              target="_blank"
              >Download Resume</a>
            <ul class="flex gap-3">${socials.map(socialLink).join('')}</ul>
          </div>
        </div>
        <img
          src="images/profile/2.png"
          alt="Harzan Chatchawan"
          width="250"
          height="250"
          class="size-48 shrink-0 rounded-full object-cover shadow-2xl ring-4 ring-sky-400/80 ring-offset-8 ring-offset-sky-950 sm:size-64"
        >
      </div>
    </section>`;
