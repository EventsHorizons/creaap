import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { contrastRatio, meetsContrast } from './contrast';
import {
  createLightTheme,
  createDarkTheme,
  createHighContrastLightTheme,
  createHighContrastDarkTheme,
} from '../theme/tokens/color.semantic';
import { brand } from '../theme/tokens/color.primitive';

describe('WCAG contrast audit', () => {
  it('light theme primary text on background meets AA', () => {
    const theme = createLightTheme();
    assert.ok(meetsContrast(theme.primaryText, theme.background, 'AA'));
  });

  it('light theme button pair meets AA', () => {
    const theme = createLightTheme();
    assert.ok(meetsContrast(theme.buttonPrimaryFg, theme.buttonPrimaryBg, 'AA'));
  });

  it('dark theme primary text on background meets AA', () => {
    const theme = createDarkTheme();
    assert.ok(meetsContrast(theme.primaryText, theme.background, 'AA'));
  });

  it('dark theme button pair meets AA', () => {
    const theme = createDarkTheme();
    assert.ok(meetsContrast(theme.buttonPrimaryFg, theme.buttonPrimaryBg, 'AA'));
  });

  it('high contrast themes meet AAA for primary pairs', () => {
    const hcLight = createHighContrastLightTheme();
    const hcDark = createHighContrastDarkTheme();
    assert.ok(meetsContrast(hcLight.primaryText, hcLight.background, 'AAA'));
    assert.ok(meetsContrast(hcDark.primaryText, hcDark.background, 'AAA'));
    assert.ok(meetsContrast(hcLight.buttonPrimaryFg, hcLight.buttonPrimaryBg, 'AAA'));
    assert.ok(meetsContrast(hcDark.buttonPrimaryFg, hcDark.buttonPrimaryBg, 'AAA'));
  });

  it('secondary text on elevated surface meets AA-large', () => {
    const theme = createLightTheme();
    const ratio = contrastRatio(theme.secondaryText, theme.cardSurface);
    assert.ok(ratio >= 3, `expected >= 3:1, got ${ratio.toFixed(2)}:1`);
  });

  it('brand coral on light paper meets AA-large for badges', () => {
    const ratio = contrastRatio(brand.light.coral, brand.light.background);
    assert.ok(ratio >= 3, `coral badge ratio ${ratio.toFixed(2)}:1`);
  });
});
