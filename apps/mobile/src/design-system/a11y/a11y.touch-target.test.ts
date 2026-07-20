import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { A11Y } from '../theme/design-tokens';
import { premiumButtonSizes, iconButtonSizes, premiumHeroHeight } from '../theme/buttons';
import { auditTouchTargetSizes, hitSlopForSize, meetsMinTouchTarget } from './touch-target';

describe('Touch target audit', () => {
  it('primary button sizes meet 44pt minimum', () => {
    const failures = auditTouchTargetSizes({
      sm: premiumButtonSizes.sm.height,
      md: premiumButtonSizes.md.height,
      lg: premiumButtonSizes.lg.height,
      hero: premiumHeroHeight,
    });
    assert.deepEqual(failures, []);
  });

  it('icon buttons below 44pt receive hitSlop padding', () => {
    for (const size of Object.values(iconButtonSizes)) {
      if (size < A11Y.minTouchTarget) {
        const slop = hitSlopForSize(size)!;
        assert.equal(size + slop.top + slop.bottom, A11Y.minTouchTarget);
        assert.equal(size + slop.left + slop.right, A11Y.minTouchTarget);
      } else {
        assert.ok(meetsMinTouchTarget(size));
        assert.equal(hitSlopForSize(size), undefined);
      }
    }
  });

  it('documents sub-minimum visual sizes with hitSlop compensation', () => {
    const subMin = auditTouchTargetSizes(iconButtonSizes as Record<string, number>);
    assert.ok(subMin.length > 0, 'icon sizes sm–lg use hitSlop — documented here');
    assert.ok(subMin.every((entry) => entry.includes('44')));
  });
});
