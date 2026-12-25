export const toggleButton = (attribute, value, label, pressed = false) =>
  `<button type="button" class="filter" ${attribute}="${value}" aria-pressed="${pressed}">${label}</button>`;
