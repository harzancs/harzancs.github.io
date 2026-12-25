import { toggleButton } from './toggle-button.js';

// Every switch on the page stays in sync (see main.js)
export const languageSwitch = () => `
  <div class="ml-auto flex gap-2" role="group" aria-label="Language / ภาษา">
    ${toggleButton('data-set-lang', 'en', 'EN', true)}
    ${toggleButton('data-set-lang', 'th', 'ไทย')}
  </div>`;
