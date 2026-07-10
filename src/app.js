import {
  contrastRatio,
  formatCssVariables,
  generatePalette,
  normalizeHex,
  randomHex
} from './color.js';

const DEFAULT_COLOR = '#6750A4';
const STORAGE_KEY = 'matiz:last-color';

const elements = {
  form: document.querySelector('[data-color-form]'),
  picker: document.querySelector('[data-color-picker]'),
  input: document.querySelector('[data-color-input]'),
  error: document.querySelector('[data-color-error]'),
  palette: document.querySelector('[data-palette]'),
  random: document.querySelector('[data-random]'),
  copyCss: document.querySelector('[data-copy-css]'),
  exportJson: document.querySelector('[data-export-json]'),
  share: document.querySelector('[data-share]'),
  toast: document.querySelector('[data-toast]')
};

let currentColor = getInitialColor();
let currentPalette = [];
let toastTimer;

function getInitialColor() {
  const queryColor = new URLSearchParams(window.location.search).get('color');
  const storedColor = window.localStorage.getItem(STORAGE_KEY);
  return normalizeHex(queryColor) || normalizeHex(storedColor) || DEFAULT_COLOR;
}

function setColor(value, { updateUrl = true } = {}) {
  const normalized = normalizeHex(value);

  if (!normalized) {
    elements.error.textContent = 'Usa un hexadecimal válido, por ejemplo #6750A4.';
    elements.input.setAttribute('aria-invalid', 'true');
    return false;
  }

  currentColor = normalized;
  currentPalette = generatePalette(currentColor);
  const readableAccent = currentPalette
    .filter(({ step }) => step >= 500)
    .find(({ hex }) => contrastRatio(hex, '#F8F9FC') >= 4.5)?.hex || '#344054';

  elements.input.value = currentColor;
  elements.picker.value = currentColor;
  elements.input.removeAttribute('aria-invalid');
  elements.error.textContent = '';
  document.documentElement.style.setProperty('--accent', currentColor);
  document.documentElement.style.setProperty('--accent-readable', readableAccent);
  window.localStorage.setItem(STORAGE_KEY, currentColor);

  if (updateUrl) {
    const url = new URL(window.location.href);
    url.searchParams.set('color', currentColor.slice(1));
    window.history.replaceState({}, '', url);
  }

  renderPalette();
  return true;
}

function renderPalette() {
  const fragment = document.createDocumentFragment();

  for (const color of currentPalette) {
    const card = document.createElement('button');
    card.className = 'swatch';
    card.type = 'button';
    card.style.setProperty('--swatch', color.hex);
    card.style.setProperty('--swatch-text', color.text);
    card.dataset.copyColor = color.hex;
    card.setAttribute('aria-label', `Copiar color ${color.step}, ${color.hex}`);

    const step = document.createElement('span');
    step.className = 'swatch__step';
    step.textContent = color.step;

    const details = document.createElement('span');
    details.className = 'swatch__details';

    const hex = document.createElement('strong');
    hex.textContent = color.hex;

    const contrast = document.createElement('small');
    contrast.textContent = `${color.contrast}:1 · ${color.contrast >= 7 ? 'AAA' : 'AA'}`;

    details.append(hex, contrast);
    card.append(step, details);
    fragment.append(card);
  }

  elements.palette.replaceChildren(fragment);
}

async function copyText(text, message) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.append(helper);
    helper.select();
    document.execCommand('copy');
    helper.remove();
  }

  showToast(message);
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  elements.toast.textContent = message;
  elements.toast.classList.add('toast--visible');
  toastTimer = window.setTimeout(() => {
    elements.toast.classList.remove('toast--visible');
  }, 2200);
}

function downloadPalette() {
  const payload = JSON.stringify({
    name: `Matiz ${currentColor}`,
    base: currentColor,
    generatedAt: new Date().toISOString(),
    colors: currentPalette
  }, null, 2);
  const blob = new Blob([payload], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `matiz-${currentColor.slice(1).toLowerCase()}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
  showToast('Paleta exportada en JSON');
}

elements.form.addEventListener('submit', (event) => {
  event.preventDefault();
  setColor(elements.input.value);
});

elements.picker.addEventListener('input', (event) => {
  setColor(event.target.value);
});

elements.random.addEventListener('click', () => {
  setColor(randomHex());
});

elements.palette.addEventListener('click', (event) => {
  const swatch = event.target.closest('[data-copy-color]');
  if (swatch) {
    copyText(swatch.dataset.copyColor, `${swatch.dataset.copyColor} copiado`);
  }
});

elements.copyCss.addEventListener('click', () => {
  copyText(formatCssVariables(currentPalette), 'Variables CSS copiadas');
});

elements.exportJson.addEventListener('click', downloadPalette);

elements.share.addEventListener('click', () => {
  const url = new URL(window.location.href);
  url.searchParams.set('color', currentColor.slice(1));
  copyText(url.toString(), 'Enlace de la paleta copiado');
});

setColor(currentColor, { updateUrl: false });
