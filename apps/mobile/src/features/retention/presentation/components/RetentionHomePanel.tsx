import React from 'react';
import { View } from 'react-native';
import type { RetentionHome } from '@creaap/types';
import { CareerOsValueCard } from '@features/premium/presentation/components/CareerOsValueCard';
import { RetentionWelcomeBanner } from './RetentionWelcomeBanner';
import { SuggestedActionsRow } from './RetentionSuggestedActionsRow';
import { DailyPicksRail } from './RetentionDailyPicksRail';
import { SavedHighlightsRail } from './RetentionSavedHighlightsRail';
import { WeeklyPulseCard } from './RetentionWeeklyPulseCard';
import { GrowthProgressCard, GrowthDigestCard } from './RetentionGrowthCards';

export { RetentionWelcomeBanner } from './RetentionWelcomeBanner';
export { SuggestedActionsRow } from './RetentionSuggestedActionsRow';
export { DailyPicksRail } from './RetentionDailyPicksRail';
export { SavedHighlightsRail } from './RetentionSavedHighlightsRail';
export { WeeklyPulseCard } from './RetentionWeeklyPulseCard';

interface RetentionHomePanelProps {
  home: RetentionHome;
  showWelcome?: boolean;
  onDismissWelcome?: () => void;
}

export function RetentionHomePanel({ home, showWelcome = true, onDismissWelcome }: RetentionHomePanelProps) {
  return (
    <View>
      {showWelcome ? (
        <RetentionWelcomeBanner home={home} onDismiss={onDismissWelcome} />
      ) : null}
      {home.progress ? <GrowthProgressCard progress={home.progress} /> : null}
      <CareerOsValueCard />
      <SuggestedActionsRow actions={home.suggestedActions} />
      {home.digest ? <GrowthDigestCard digest={home.digest} /> : null}
      <DailyPicksRail profiles={home.dailyPicks.profiles} posts={home.dailyPicks.posts} />
      <SavedHighlightsRail posts={home.savedHighlights} />
      <WeeklyPulseCard pulse={home.weeklyPulse} />
    </View>
  );
}
