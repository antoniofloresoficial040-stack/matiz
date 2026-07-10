const HEX_PATTERN = /^#?([\da-f]{3}|[\da-f]{6})$/i;

const SCALE = [
  { step: 50, target: '#ffffff', amount: 0.92 },
  { step: 100, target: '#ffffff', amount: 0.82 },
  { step: 200, target: '#ffffff', amount: 0.65 },
  { step: 300, target: '#ffffff', amount: 0.45 },
  { step: 400, target: '#ffffff', amount: 0.22 },
  { step: 500, target: null, amount: 0 },
  { step: 600, target: '#000000', amount: 0.12 },
  { step: 700, target: '#000000', amount: 0.28 },
  { step: 800, target: '#000000', amount: 0.46 },
  { step: 900, target: '#000000', amount: 0.62 },
  { step: 950, target: '#000000', amount: 0.75 }
];

export function normalizeHex(value) {
  const candidate = String(value ?? '').trim();

  if (!HEX_PATTERN.test(candidate)) {
    return null;
  }

  const raw = candidate.replace('#', '').toUpperCase();
  const expanded = raw.length === 3
    ? raw.split('').map((character) => character.repeat(2)).join('')
    : raw;

  return `#${expanded}`;
}

export function hexToRgb(hex) {
  const normalized = normalizeHex(hex);

  if (!normalized) {
    throw new TypeError(`Color hexadecimal no válido: ${hex}`);
  }

  return {
    r: Number.parseInt(normalized.slice(1, 3), 16),
    g: Number.parseInt(normalized.slice(3, 5), 16),
    b: Number.parseInt(normalized.slice(5, 7), 16)
  };
}

export function rgbToHex({ r, g, b }) {
  const channel = (value) => Math.round(Math.min(255, Math.max(0, value)))
    .toString(16)
    .padStart(2, '0');

  return `#${channel(r)}${channel(g)}${channel(b)}`.toUpperCase();
}

export function mixColors(source, target, amount) {
  const from = hexToRgb(source);
  const to = hexToRgb(target);
  const ratio = Math.min(1, Math.max(0, amount));

  return rgbToHex({
    r: from.r + (to.r - from.r) * ratio,
    g: from.g + (to.g - from.g) * ratio,
    b: from.b + (to.b - from.b) * ratio
  });
}

export function relativeLuminance(hex) {
  const channels = Object.values(hexToRgb(hex)).map((channel) => {
    const value = channel / 255;
    return value <= 0.03928
      ? value / 12.92
      : ((value + 0.055) / 1.055) ** 2.4;
  });

  return (0.2126 * channels[0]) + (0.7152 * channels[1]) + (0.0722 * channels[2]);
}

export function contrastRatio(first, second) {
  const light = Math.max(relativeLuminance(first), relativeLuminance(second));
  const dark = Math.min(relativeLuminance(first), relativeLuminance(second));
  return (light + 0.05) / (dark + 0.05);
}

export function preferredTextColor(background) {
  const light = '#FFFFFF';
  const dark = '#101828';
  return contrastRatio(background, dark) >= contrastRatio(background, light) ? dark : light;
}

export function generatePalette(baseColor) {
  const base = normalizeHex(baseColor);

  if (!base) {
    throw new TypeError(`Color hexadecimal no válido: ${baseColor}`);
  }

  return SCALE.map(({ step, target, amount }) => {
    const hex = target ? mixColors(base, target, amount) : base;
    const text = preferredTextColor(hex);

    return {
      step,
      hex,
      text,
      contrast: Number(contrastRatio(hex, text).toFixed(2))
    };
  });
}

export function formatCssVariables(palette, prefix = 'matiz') {
  const variables = palette
    .map(({ step, hex }) => `  --${prefix}-${step}: ${hex};`)
    .join('\n');

  return `:root {\n${variables}\n}`;
}

export function randomHex(random = Math.random) {
  return rgbToHex({
    r: random() * 255,
    g: random() * 255,
    b: random() * 255
  });
}
