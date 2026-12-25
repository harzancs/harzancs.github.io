// Marks every button with the clicked value as pressed, then calls onSelect.
function toggleGroup(attribute, onSelect) {
  const buttons = document.querySelectorAll(`[${attribute}]`);
  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const value = button.getAttribute(attribute);
      buttons.forEach((other) => other.setAttribute('aria-pressed', other.getAttribute(attribute) === value));
      onSelect(value);
    });
  });
}

// Portfolio filter
toggleGroup('data-filter', (category) => {
  document.querySelectorAll('[data-cat]').forEach((card) => {
    card.hidden = category !== 'all' && card.dataset.cat !== category;
  });
});

// Language of the bilingual sections
toggleGroup('data-set-lang', (language) => {
  document.querySelectorAll('[data-lang]').forEach((element) => {
    element.hidden = element.dataset.lang !== language;
  });
});

// Screenshot viewer
const zoom = document.getElementById('zoom');
const zoomImage = zoom.querySelector('img');

document.querySelectorAll('[data-zoom]').forEach((button) => {
  button.addEventListener('click', () => {
    const image = button.querySelector('img');
    zoomImage.src = image.src;
    zoomImage.alt = image.alt;
    zoom.showModal();
  });
});

// Close when the backdrop is clicked
zoom.addEventListener('click', (event) => {
  if (event.target === zoom) zoom.close();
});

document.getElementById('year').textContent = new Date().getFullYear();
