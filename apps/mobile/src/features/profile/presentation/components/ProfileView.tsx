import React, { useMemo, useState, useCallback, useEffect } from 'react';
import { Text, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useIsFocused } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { Href } from 'expo-router';
import { selectionAsync } from '@shared/utils/haptics';
import { Screen } from '@design-system/components/ScreenHeader';
import { useSafeGoBack } from '@core/navigation/safe-go-back';
import { IconButton } from '@design-system/components/IconButton';
import { LoadingSkeleton } from '@design-system/components/LoadingSkeleton';
import { AppIcon, TabIcons } from '@design-system/icons';
import { ProfileHero } from '@features/profile/presentation/components/ProfileHero';
import { ProfileIdentityHeader } from '@features/profile/presentation/components/ProfileIdentityHeader';
import { ProfileViewBody } from '@features/profile/presentation/components/ProfileViewBody';
import { createProfileViewStyles } from '@features/profile/presentation/components/profileViewStyles';
import {
  ProfileSocialListModal,
  type SocialListKind,
} from '@features/profile/presentation/components/ProfileSocialListModal';
import { useProfile } from '@features/discover/infrastructure/queries/use-discover';
import { useSaveToCollection } from '@features/library/infrastructure/queries/useCollections';
import { useSavePost, useUpdatePost, useDeletePost } from '@features/feed/infrastructure/queries/useFeed';
import { EditPostSheet } from '@features/profile/presentation/components/EditPostSheet';
import { useRequestCollaboration, useStartConversation } from '@features/connect/infrastructure/queries/useChatActions';
import { useFollowProfile } from '@features/social/infrastructure/queries/use-interactions';
import { CollaborateRequestSheet } from '@features/social/presentation/components/interactions/CollaborateRequestSheet';
import { shareContent } from '@shared/utils/shareContent';
import { useAuthStore } from '@features/authentication/infrastructure/state/authStore';
import { ProfileTrustMenu } from '@features/trust/presentation/components/ProfileTrustMenu';
import { ReportSheet } from '@features/trust/presentation/components/ReportSheet';
import { useBlockUser } from '@features/trust/infrastructure/queries/useTrust';
import { useTheme } from '@design-system/theme/ThemeContext';
import { layout } from '@design-system/theme';
import { useEnteringFadeDown } from '@design-system/a11y/entering-motion';
import { useSafeTabBarHeight } from '@shared/hooks/useSafeTabBarHeight';
import type { ProfileGalleryItem } from '@features/profile/presentation/components/ProfileContentTabs';

export interface ProfileViewProps {
  username: string;
  embeddedInTabs?: boolean;
  showBack?: boolean;
  backFallback?: Href;
}

export function ProfileView({
  username,
  embeddedInTabs = false,
  showBack,
  backFallback = '/(tabs)/discover',
}: ProfileViewProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const tabBarHeight = useSafeTabBarHeight(embeddedInTabs);
  const isFocused = useIsFocused();
  const authUser = useAuthStore((s) => s.user);
  const { colors } = useTheme();
  const styles = useMemo(
    () => createProfileViewStyles(colors, embeddedInTabs ? tabBarHeight : layout.space.xl),
    [colors, embeddedInTabs, tabBarHeight],
  );

  const { data: profile, isLoading, isError, refetch } = useProfile(
    username,
    !embeddedInTabs || isFocused,
  );

  const saveToCollection = useSaveToCollection();
  const savePost = useSavePost();
  const updatePost = useUpdatePost();
  const deletePost = useDeletePost();
  const requestCollaboration = useRequestCollaboration();
  const startConversation = useStartConversation();
  const followProfile = useFollowProfile();
  const blockUser = useBlockUser();

  const [socialModal, setSocialModal] = useState<SocialListKind | null>(null);
  const [isFollowing, setIsFollowing] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [trustMenuOpen, setTrustMenuOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [editPost, setEditPost] = useState<ProfileGalleryItem | null>(null);
  const [collaborateOpen, setCollaborateOpen] = useState(false);

  const isOwnProfile = authUser?.profile?.username === profile?.username;

  useEffect(() => {
    if (profile?.isFollowing != null) setIsFollowing(profile.isFollowing);
  }, [profile?.isFollowing]);

  useEffect(() => {
    if (profile?.isSaved != null) setIsSaved(profile.isSaved);
  }, [profile?.isSaved]);

  const shouldShowBack = showBack ?? (!isOwnProfile || router.canGoBack());
  const safeBack = useSafeGoBack(backFallback);
  const bodyEntering = useEnteringFadeDown();

  const goEditProfile = useCallback(() => {
    router.push('/settings/account/edit-profile' as Href);
  }, [router]);

  const goSettings = useCallback(() => {
    router.push('/settings' as Href);
  }, [router]);

  const goLibrary = useCallback(() => {
    router.push('/library' as Href);
  }, [router]);

  const handleFollow = useCallback(() => {
    if (!profile?.id) return;
    const prev = isFollowing;
    const next = !prev;
    setIsFollowing(next);
    followProfile.mutate(
      { profileId: profile.id, follow: next },
      { onError: () => setIsFollowing(prev) },
    );
  }, [profile?.id, isFollowing, followProfile]);

  const handleSave = useCallback(() => {
    if (!profile?.id) return;
    const prev = isSaved;
    const next = !prev;
    setIsSaved(next);
    saveToCollection.mutate(
      {
        profileId: profile.id,
        mediaUrl: profile.coverUrl ?? profile.avatarUrl ?? undefined,
        save: next,
      },
      { onError: () => setIsSaved(prev) },
    );
  }, [profile, isSaved, saveToCollection]);

  const handleCollaborate = useCallback(() => {
    if (!profile?.userId) {
      Alert.alert('No disponible', 'No se puede colaborar con este perfil.');
      return;
    }
    setCollaborateOpen(true);
  }, [profile?.userId]);

  const confirmCollaborate = useCallback(() => {
    if (!profile?.userId) return;
    requestCollaboration.mutate(profile.userId, {
      onSuccess: () => setCollaborateOpen(false),
    });
  }, [profile?.userId, requestCollaboration]);

  const handleMessage = useCallback(() => {
    if (!profile?.userId) {
      Alert.alert('No disponible', 'No se puede enviar mensaje.');
      return;
    }
    startConversation.mutate({
      otherUserId: profile.userId,
      displayName: profile.displayName,
    });
  }, [profile?.userId, profile?.displayName, startConversation]);

  const handleShare = useCallback(async () => {
    if (!profile) return;
    await shareContent({
      title: `${profile.displayName} · ${profile.disciplines[0] ?? 'creativo'} en Creaap`,
      url: `https://creaap.app/profile/${profile.username}`,
    });
  }, [profile]);

  const handleSaveItem = useCallback(
    (item: ProfileGalleryItem, currentlySaved: boolean) => {
      if (item.postId) {
        savePost.mutate({ postId: item.postId, save: !currentlySaved });
        return;
      }
      saveToCollection.mutate({
        mediaUrl: item.uri ?? undefined,
        save: !currentlySaved,
      });
    },
    [savePost, saveToCollection],
  );

  const handleEditPost = useCallback((item: ProfileGalleryItem) => {
    setEditPost(item);
  }, []);

  const handleDeletePost = useCallback(
    (item: ProfileGalleryItem) => {
      if (!item.postId) return;
      Alert.alert('Eliminar publicación', 'Esta acción no se puede deshacer.', [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => {
            deletePost.mutate(item.postId!, {
              onSuccess: () => {
                void refetch();
              },
            });
          },
        },
      ]);
    },
    [deletePost, refetch],
  );

  const handleSaveEditPost = useCallback(
    (data: { postId: string; title: string; body: string }) => {
      updatePost.mutate(data, {
        onSuccess: () => {
          setEditPost(null);
          void refetch();
        },
      });
    },
    [updatePost, refetch],
  );

  const handleMetricPress = useCallback(
    (key: SocialListKind) => {
      void selectionAsync();
      if (key === 'saved') {
        router.push('/library' as Href);
        return;
      }
      setSocialModal(key);
    },
    [router],
  );

  const handleBlock = useCallback(() => {
    if (!profile?.userId) return;
    blockUser.mutate(profile.userId, {
      onSuccess: () => safeBack(),
    });
  }, [profile?.userId, blockUser, safeBack]);

  if (isLoading) {
    return (
      <Screen edges={embeddedInTabs ? ['top'] : undefined}>
        <LoadingSkeleton variant="profile" />
      </Screen>
    );
  }

  if (isError || !profile) {
    return (
      <Screen>
        <IconButton onPress={safeBack} accessibilityLabel="Volver" style={styles.errorBack}>
          <AppIcon name={TabIcons.back} size={18} />
        </IconButton>
        <Text style={styles.errorText}>Perfil no encontrado</Text>
      </Screen>
    );
  }

  const coverUri = profile.coverUrl ?? profile.avatarUrl;
  const stats = profile.stats ?? {
    followers: 0,
    following: 0,
    saved: 0,
    collaborations: 0,
    posts: 0,
    reputation: profile.reputationScore,
  };

  return (
    <Screen edges={embeddedInTabs ? ['top'] : ['bottom']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll} bounces>
        <ProfileHero
          coverUri={coverUri}
          topInset={insets.top}
          showBack={shouldShowBack}
          onBack={safeBack}
          isOwnProfile={isOwnProfile}
          onSettings={goSettings}
          onLibrary={isOwnProfile ? goLibrary : undefined}
          onEdit={isOwnProfile ? goEditProfile : undefined}
          onTrustMenu={!isOwnProfile ? () => setTrustMenuOpen(true) : undefined}
        />

        <ProfileIdentityHeader
          displayName={profile.displayName}
          username={profile.username}
          avatarUrl={profile.avatarUrl}
          primaryDiscipline={profile.disciplines[0]}
          location={profile.location}
          isVerified={profile.isVerified}
          accountVerified={profile.accountVerified ?? false}
          reputationScore={stats.reputation ?? profile.reputationScore}
          reputationTier={profile.reputationTier}
          openToCollaborate={profile.openToCollaborate ?? false}
        />

        <ProfileViewBody
          styles={styles}
          entering={bodyEntering}
          isOwnProfile={isOwnProfile}
          bio={profile.bio}
          disciplines={profile.disciplines ?? []}
          interests={profile.interests ?? []}
          preferredFormats={profile.preferredFormats ?? []}
          goals={profile.goals ?? []}
          introVideoUrl={profile.introVideoUrl}
          posts={profile.posts ?? []}
          portfolio={profile.portfolioItems ?? []}
          savedCount={stats.saved}
          stats={stats}
          isFollowing={isFollowing}
          isSaved={isSaved}
          actionLoading={{
            follow: followProfile.isPending,
            save: saveToCollection.isPending,
            collaborate: requestCollaboration.isPending,
          }}
          onMetricPress={handleMetricPress}
          onFollow={handleFollow}
          onMessage={handleMessage}
          onCollaborate={handleCollaborate}
          onSave={handleSave}
          onShare={handleShare}
          onEditProfile={goEditProfile}
          onSaveItem={handleSaveItem}
          onEditPost={isOwnProfile ? handleEditPost : undefined}
          onDeletePost={isOwnProfile ? handleDeletePost : undefined}
        />
      </ScrollView>

      <ProfileSocialListModal
        visible={socialModal !== null}
        kind={socialModal}
        count={socialModal ? stats[socialModal] : 0}
        username={profile.username}
        onClose={() => setSocialModal(null)}
      />

      {!isOwnProfile ? (
        <>
          <ProfileTrustMenu
            visible={trustMenuOpen}
            displayName={profile.displayName}
            onClose={() => setTrustMenuOpen(false)}
            onReport={() => setReportOpen(true)}
            onBlock={handleBlock}
          />
          <ReportSheet
            visible={reportOpen}
            targetType="PROFILE"
            targetId={profile.id}
            targetLabel={profile.displayName}
            onClose={() => setReportOpen(false)}
          />
        </>
      ) : null}

      <EditPostSheet
        visible={editPost !== null}
        postId={editPost?.postId ?? null}
        initialTitle={editPost?.title}
        initialBody={editPost?.body}
        onClose={() => setEditPost(null)}
        onSave={handleSaveEditPost}
        loading={updatePost.isPending}
      />

      {!isOwnProfile && profile ? (
        <CollaborateRequestSheet
          visible={collaborateOpen}
          displayName={profile.displayName}
          loading={requestCollaboration.isPending}
          onClose={() => setCollaborateOpen(false)}
          onConfirm={confirmCollaborate}
        />
      ) : null}
    </Screen>
  );
}
