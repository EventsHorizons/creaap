import React, { useMemo, useState, useCallback, useEffect } from 'react';

import {

  View,

  Text,

  StyleSheet,

  ScrollView,

  Alert,

} from 'react-native';

import Animated from 'react-native-reanimated';

import { useEnteringFadeDown } from '@/hooks/useEnteringAnimation';

import { impactAsync, selectionAsync, Haptics } from '@/utils/haptics';

import { useRouter } from 'expo-router';
import { useIsFocused } from '@react-navigation/native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useSafeTabBarHeight } from '@/hooks/useSafeTabBarHeight';

import type { Href } from 'expo-router';

import { Screen } from '@/components/ui/ScreenHeader';

import { useSafeGoBack } from '@/navigation/safeGoBack';

import { IconButton } from '@/components/ui/IconButton';

import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton';

import { AppIcon, TabIcons } from '@/components/icons';

import { ProfileHero } from '@/components/profile/ProfileHero';

import { ProfileIdentityHeader } from '@/components/profile/ProfileIdentityHeader';

import { ProfileSocialMetrics } from '@/components/profile/ProfileSocialMetrics';

import { ProfileActionBar } from '@/components/profile/ProfileActionBar';

import { ProfileTasteSections } from '@/components/profile/ProfileTasteSections';

import { ProfileCreativeDnaPanel } from '@/components/profile/ProfileCreativeDnaPanel';
import { ProfileCareerOsBlock } from '@/components/profile/ProfileCareerOsBlock';

import { ProfileIntroVideo } from '@/components/profile/ProfileIntroVideo';

import { ProfileContentTabs, type ProfileGalleryItem } from '@/components/profile/ProfileContentTabs';

import {

  ProfileSocialListModal,

  type SocialListKind,

} from '@/components/profile/ProfileSocialListModal';

import { useProfile } from '@/hooks/useDiscover';

import { useSaveToCollection } from '@/hooks/useCollections';

import { useSavePost, useUpdatePost, useDeletePost } from '@/hooks/useFeed';
import { EditPostSheet } from '@/components/profile/EditPostSheet';

import { useRequestCollaboration, useStartConversation } from '@/hooks/useChatActions';

import { useFollowProfile } from '@/interactions/useInteractions';
import { CollaborateRequestSheet } from '@/components/interactions/CollaborateRequestSheet';
import { shareContent } from '@/utils/shareContent';

import { useAuthStore } from '@/stores/authStore';

import { ProfileTrustMenu } from '@/components/trust/ProfileTrustMenu';

import { ReportSheet } from '@/components/trust/ReportSheet';

import { useBlockUser } from '@/hooks/useTrust';

import { useTheme } from '@/theme/ThemeContext';

import { spacing, typography } from '@/theme';

import type { ColorPalette } from '@/theme/palettes';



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

    () => createStyles(colors, embeddedInTabs ? tabBarHeight : spacing.xl),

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



  const [socialModal, setSocialModal] = useState<SocialListKind | null>(null);

  const [isFollowing, setIsFollowing] = useState(false);

  const [isSaved, setIsSaved] = useState(false);

  const [trustMenuOpen, setTrustMenuOpen] = useState(false);

  const [reportOpen, setReportOpen] = useState(false);
  const [editPost, setEditPost] = useState<ProfileGalleryItem | null>(null);
  const [collaborateOpen, setCollaborateOpen] = useState(false);

  const blockUser = useBlockUser();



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

  }, [profile?.userId, startConversation]);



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



  const handleMetricPress = useCallback((key: SocialListKind) => {

    void selectionAsync();

    if (key === 'saved') {
      router.push('/library' as Href);
      return;
    }

    setSocialModal(key);

  }, [router]);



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

      <ScrollView

        showsVerticalScrollIndicator={false}

        contentContainerStyle={styles.scroll}

        bounces

      >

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



        <Animated.View entering={bodyEntering} style={styles.body}>

          <ProfileSocialMetrics stats={stats} onPressMetric={handleMetricPress} />



          <ProfileActionBar

            isOwnProfile={isOwnProfile}

            isFollowing={isFollowing}

            isSaved={isSaved}

            loading={{
              follow: followProfile.isPending,
              save: saveToCollection.isPending,
              collaborate: requestCollaboration.isPending,
            }}

            onFollow={handleFollow}

            onMessage={handleMessage}

            onCollaborate={handleCollaborate}

            onSave={handleSave}

            onShare={handleShare}

            onEditProfile={goEditProfile}

          />



          {profile.bio ? (

            <Text style={styles.bio}>{profile.bio}</Text>

          ) : (

            isOwnProfile ? (

              <Text style={styles.bioPlaceholder}>

                Cuéntanos quién eres y qué creas. Toca editar perfil para añadir tu bio.

              </Text>

            ) : null

          )}



          <ProfileTasteSections

            disciplines={profile.disciplines ?? []}

            interests={profile.interests ?? []}

            preferredFormats={profile.preferredFormats ?? []}

            goals={profile.goals ?? []}

          />



          {isOwnProfile ? <ProfileCreativeDnaPanel /> : null}

          {isOwnProfile ? <ProfileCareerOsBlock /> : null}

          {profile.introVideoUrl ? (

            <ProfileIntroVideo uri={profile.introVideoUrl} title="Video de presentación" />

          ) : null}



          <ProfileContentTabs

            posts={profile.posts ?? []}

            portfolio={profile.portfolioItems ?? []}

            savedCount={stats.saved}

            isOwnProfile={isOwnProfile}

            onSaveItem={handleSaveItem}

            onCollaborate={!isOwnProfile ? handleCollaborate : undefined}

            onEditPost={isOwnProfile ? handleEditPost : undefined}

            onDeletePost={isOwnProfile ? handleDeletePost : undefined}

          />

        </Animated.View>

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



function createStyles(colors: ColorPalette, bottomPad: number) {

  return StyleSheet.create({

    scroll: {

      paddingBottom: bottomPad,

    },

    body: {

      paddingHorizontal: spacing.xl,

      paddingTop: spacing.lg,

      gap: spacing.lg,

    },

    bio: {

      ...typography.body,

      color: colors.text.primary,

      lineHeight: 22,

    },

    bioPlaceholder: {

      ...typography.body,

      color: colors.text.muted,

      lineHeight: 22,

      fontStyle: 'italic',

    },

    errorBack: { margin: spacing.xl },

    errorText: {

      ...typography.body,

      color: colors.text.secondary,

      textAlign: 'center',

      marginTop: spacing['2xl'],

    },

  });

}

