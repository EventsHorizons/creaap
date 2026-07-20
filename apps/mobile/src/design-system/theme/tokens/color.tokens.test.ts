import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { brand, primitive } from './color.primitive';
import {
  createLightTheme,
  createDarkTheme,
  createHighContrastLightTheme,
  createHighContrastDarkTheme,
  lightColors,
  darkColors,
  buildThemePalette,
} from './color.semantic';
import { layout } from '../layout';

describe('Studio Silence tokens', () => {
  it('brand maps from primitives', () => {
    assert.equal(brand.light.amethyst, primitive.studio.violet);
    assert.equal(brand.light.background, primitive.paper[50]);
    assert.equal(brand.dark.background, primitive.void[950]);
  });

  it('light/dark themes expose button primary pair', () => {
    const light = createLightTheme();
    const dark = createDarkTheme();
    assert.equal(light.buttonPrimaryBg, primitive.ink[900]);
    assert.equal(light.buttonPrimaryFg, primitive.chalk[100]);
    assert.equal(dark.buttonPrimaryBg, primitive.chalk[100]);
    assert.equal(dark.buttonPrimaryFg, primitive.ink[900]);
  });

  it('high contrast themes use max contrast pairs', () => {
    const hcLight = createHighContrastLightTheme();
    const hcDark = createHighContrastDarkTheme();
    assert.equal(hcLight.buttonPrimaryBg, primitive.hc.black);
    assert.equal(hcLight.buttonPrimaryFg, primitive.hc.white);
    assert.equal(hcDark.buttonPrimaryBg, primitive.hc.white);
    assert.equal(hcDark.buttonPrimaryFg, primitive.hc.black);
  });

  it('color palette includes interactive accessors', () => {
    assert.equal(lightColors.interactive.primaryBg, lightColors.scheme.buttonPrimaryBg);
    assert.equal(darkColors.interactive.primaryFg, darkColors.scheme.buttonPrimaryFg);
  });

  it('buildThemePalette resolves highContrast mode', () => {
    const hc = buildThemePalette('highContrast', false);
    assert.equal(hc.isHighContrast, true);
    assert.equal(hc.theme.background, primitive.hc.white);
  });

  it('layout space matches 4pt grid', () => {
    assert.equal(layout.space.xs, 4);
    assert.equal(layout.space.lg, 16);
    assert.equal(layout.space['4xl'], 48);
  });

  it('layout shell tokens for desktop web', () => {
    assert.equal(layout.breakpoint.desktop, 768);
    assert.equal(layout.shell.sidebarWidth, 240);
    assert.equal(layout.shell.contentMaxWidth, 680);
  });
});
