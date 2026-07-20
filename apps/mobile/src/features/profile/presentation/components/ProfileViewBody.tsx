import React from 'react';
import { Text } from 'react-native';
import Animated from 'react-native-reanimated';
import type { BaseAnimationBuilder } from 'react-native-reanimated';
import { ProfileSocialMetrics } from './ProfileSocialMetrics';
import { ProfileActionBar } from './ProfileActionBar';
import { ProfileTasteSections } from './ProfileTasteSections';
import { ProfileCreativeDnaPanel } from './ProfileCreativeDnaPanel';
import { ProfileCareerOsBlock } from './ProfileCareerOsBlock';
import { ProfileIntroVideo } from './ProfileIntroVideo';
import type { ProfilePostItem, ProfilePortfolioItem, ProfileStats } from '@creaap/types';
import { ProfileContentTabs, type ProfileGalleryItem } from './ProfileContentTabs';
import type { ProfileViewStyles } from './profileViewStyles';
import type { SocialListKind } from './ProfileSocialListModal';

export interface ProfileViewBodyProps {
  styles: ProfileViewStyles;
  entering: BaseAnimationBuilder | undefined;
  isOwnProfile: boolean;
  bio?: string | null;
  disciplines: string[];
  interests: string[];
  preferredFormats: string[];
  goals: string[];
  introVideoUrl?: string | null;
  posts: ProfilePostItem[];
  portfolio: ProfilePortfolioItem[];
  savedCount: number;
  stats: ProfileStats;
  isFollowing: boolean;
  isSaved: boolean;
  actionLoading: {
    follow: boolean;
    save: boolean;
    collaborate: boolean;
  };
  onMetricPress: (key: SocialListKind) => void;
  onFollow: () => void;
  onMessage: () => void;
  onCollaborate: () => void;
  onSave: () => void;
  onShare: () => void;
  onEditProfile: () => void;
  onSaveItem: (item: ProfileGalleryItem, currentlySaved: boolean) => void;
  onEditPost?: (item: ProfileGalleryItem) => void;
  onDeletePost?: (item: ProfileGalleryItem) => void;
}

export function ProfileViewBody({
  styles,
  entering,
  isOwnProfile,
  bio,
  disciplines,
  interests,
  preferredFormats,
  goals,
  introVideoUrl,
  posts,
  portfolio,
  savedCount,
  stats,
  isFollowing,
  isSaved,
  actionLoading,
  onMetricPress,
  onFollow,
  onMessage,
  onCollaborate,
  onSave,
  onShare,
  onEditProfile,
  onSaveItem,
  onEditPost,
  onDeletePost,
}: ProfileViewBodyProps) {
  return (
    <Animated.View entering={entering} style={styles.body}>
      <ProfileSocialMetrics stats={stats} onPressMetric={onMetricPress} />

      <ProfileActionBar
        isOwnProfile={isOwnProfile}
        isFollowing={isFollowing}
        isSaved={isSaved}
        loading={actionLoading}
        onFollow={onFollow}
        onMessage={onMessage}
        onCollaborate={onCollaborate}
        onSave={onSave}
        onShare={onShare}
        onEditProfile={onEditProfile}
      />

      {bio ? (
        <Text style={styles.bio}>{bio}</Text>
      ) : isOwnProfile ? (
        <Text style={styles.bioPlaceholder}>
          Cuéntanos quién eres y qué creas. Toca editar perfil para añadir tu bio.
        </Text>
      ) : null}

      <ProfileTasteSections
        disciplines={disciplines}
        interests={interests}
        preferredFormats={preferredFormats}
        goals={goals}
      />

      {isOwnProfile ? <ProfileCreativeDnaPanel /> : null}
      {isOwnProfile ? <ProfileCareerOsBlock /> : null}
      {introVideoUrl ? (
        <ProfileIntroVideo uri={introVideoUrl} title="Video de presentación" />
      ) : null}

      <ProfileContentTabs
        posts={posts}
        portfolio={portfolio}
        savedCount={savedCount}
        isOwnProfile={isOwnProfile}
        onSaveItem={onSaveItem}
        onCollaborate={!isOwnProfile ? onCollaborate : undefined}
        onEditPost={isOwnProfile ? onEditPost : undefined}
        onDeletePost={isOwnProfile ? onDeletePost : undefined}
      />
    </Animated.View>
  );
}
