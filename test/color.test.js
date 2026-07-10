import test from 'node:test';
import assert from 'node:assert/strict';

import {
  contrastRatio,
  formatCssVariables,
  generatePalette,
  mixColors,
  normalizeHex,
  randomHex
} from '../src/color.js';

test('normaliza colores de tres y seis dígitos', () => {
  assert.equal(normalizeHex('#abc'), '#AABBCC');
  assert.equal(normalizeHex('6750a4'), '#6750A4');
  assert.equal(normalizeHex('  #FFFFFF  '), '#FFFFFF');
});

test('rechaza colores hexadecimales no válidos', () => {
  assert.equal(normalizeHex('#12'), null);
  assert.equal(normalizeHex('violet'), null);
  assert.equal(normalizeHex(undefined), null);
});

test('mezcla dos colores respetando los límites', () => {
  assert.equal(mixColors('#000000', '#FFFFFF', 0.5), '#808080');
  assert.equal(mixColors('#123456', '#FFFFFF', -1), '#123456');
  assert.equal(mixColors('#123456', '#FFFFFF', 2), '#FFFFFF');
});

test('calcula el contraste WCAG entre blanco y negro', () => {
  assert.equal(contrastRatio('#000000', '#FFFFFF'), 21);
});

test('genera una escala completa y conserva el color base en 500', () => {
  const palette = generatePalette('#6750A4');

  assert.equal(palette.length, 11);
  assert.deepEqual(palette.map(({ step }) => step), [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]);
  assert.equal(palette.find(({ step }) => step === 500).hex, '#6750A4');
  assert.ok(palette.every(({ contrast }) => contrast >= 4.5));
});

test('formatea la paleta como variables CSS', () => {
  const css = formatCssVariables(generatePalette('#FF0000'));

  assert.match(css, /^:root \{/);
  assert.match(css, /--matiz-500: #FF0000;/);
  assert.match(css, /--matiz-950:/);
});

test('permite inyectar aleatoriedad para generar un color reproducible', () => {
  assert.equal(randomHex(() => 0.5), '#808080');
});
