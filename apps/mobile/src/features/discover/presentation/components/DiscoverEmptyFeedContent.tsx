import React from 'react';
import { ScrollView } from 'react-native';
import type { RetentionHome } from '@creaap/types';
import { EmptyState } from '@design-system/components/EmptyState';
import { TabIcons } from '@design-system/icons';
import { NAV } from '@/content/navigationCopy';
import { ASYNC_COPY, DISCOVER_STATES } from '@/content/screenStates';
import {
  RetentionHomePanel,
  RetentionWelcomeBanner,
} from '@features/retention/presentation/components/RetentionHomePanel';
import type { DiscoverScreenStyles } from '../screens/discoverScreenStyles';

export interface DiscoverEmptyFeedContentProps {
  styles: DiscoverScreenStyles;
  retentionHome?: RetentionHome | null;
  onGoFeed: () => void;
}

export function DiscoverEmptyFeedContent({
  styles,
  retentionHome,
  onGoFeed,
}: DiscoverEmptyFeedContentProps) {
  return (
    <ScrollView contentContainerStyle={styles.emptyScroll}>
      {retentionHome ? (
        <>
          <RetentionWelcomeBanner home={retentionHome} compact />
          <RetentionHomePanel home={retentionHome} showWelcome={false} />
        </>
      ) : null}
      <EmptyState
        variant="empty"
        iconName={TabIcons.discover}
        title={DISCOVER_STATES.emptyTitle}
        description={DISCOVER_STATES.emptyDescription}
        actionLabel={NAV.goFeed}
        onAction={onGoFeed}
      />
    </ScrollView>
  );
}
