// Auth
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthResponse extends AuthTokens {
  user: UserSummary;
}

export interface UserSummary {
  id: string;
  email: string;
  onboardingCompleted?: boolean;
  emailVerified?: boolean;
  profile?: ProfileSummary | null;
}

// Profile
export interface ProfileSummary {
  id: string;
  userId?: string;
  username: string;
  displayName: string;
  bio?: string | null;
  location?: string | null;
  avatarUrl?: string | null;
  coverUrl?: string | null;
  introVideoUrl?: string | null;
  disciplines: string[];
  skills: string[];
  reputationScore: number;
  reputationTier: ReputationTier;
  isVerified: boolean;
  /** Cuenta con email confirmado — badge azul estilo Tinder */
  accountVerified?: boolean;
  visibility?: 'PUBLIC' | 'PRIVATE' | 'UNLISTED';
  affinityScore?: number;
}

export interface UpdateProfilePayload {
  displayName?: string;
  bio?: string;
  location?: string;
  avatarUrl?: string;
  coverUrl?: string;
  visibility?: 'PUBLIC' | 'PRIVATE' | 'UNLISTED';
  disciplines?: string[];
  skills?: string[];
}

export interface ProfileStats {
  followers: number;
  following: number;
  saved: number;
  collaborations: number;
  posts: number;
  reputation: number;
}

export interface ProfilePortfolioItem {
  id: string;
  title?: string | null;
  description?: string | null;
  tags: string[];
  mediaUrl?: string | null;
  mediaType?: string | null;
  thumbnailUrl?: string | null;
}

export interface ProfilePostItem {
  id: string;
  type: PostType;
  title?: string | null;
  body?: string | null;
  mediaUrl?: string | null;
  thumbnailUrl?: string | null;
  tags: string[];
  createdAt: string;
}

export interface ProfileDetail extends ProfileSummary {
  interests: string[];
  goals: string[];
  preferredFormats: string[];
  portfolioItems: ProfilePortfolioItem[];
  stats: ProfileStats;
  posts: ProfilePostItem[];
  openToCollaborate: boolean;
  isFollowing?: boolean;
  isSaved?: boolean;
}

export type ReputationTier = 'EMERGING' | 'GROWING' | 'ESTABLISHED' | 'PRO';

// Discovery
export interface MatchReason {
  key: string;
  label: string;
  strength: 'primary' | 'secondary';
}

export interface DiscoverCard {
  id: string;
  profileId: string;
  userId: string;
  username: string;
  displayName: string;
  bio?: string | null;
  location?: string | null;
  disciplines: string[];
  tags: string[];
  introVideoUrl?: string | null;
  avatarUrl?: string | null;
  coverUrl?: string | null;
  affinityScore?: number;
  matchReasons?: MatchReason[];
  isFollowing?: boolean;
  isSaved?: boolean;
  featuredPostId?: string | null;
  isPostLiked?: boolean;
}

export type SwipeDirection = 'RIGHT_PROFILE_LIKE' | 'LEFT_CONTENT_INTEREST';
export type SwipeTargetType = 'PROFILE' | 'CONTENT';

export interface SwipePayload {
  targetId: string;
  targetType: SwipeTargetType;
  direction: SwipeDirection;
  dwellMs?: number;
}

export interface SwipeResponse {
  id: string;
  isMatch: boolean;
  matchId?: string;
}

// Feed
export type PostType = 'VIDEO' | 'IMAGE' | 'AUDIO' | 'TEXT' | 'PROJECT' | 'CALL';

export interface FeedPost {
  id: string;
  authorId: string;
  author: ProfileSummary;
  type: PostType;
  title?: string | null;
  body?: string | null;
  mediaUrl?: string | null;
  thumbnailUrl?: string | null;
  tags: string[];
  createdAt: string;
  likeCount: number;
  commentCount?: number;
  isLiked: boolean;
  isSaved: boolean;
  affinityScore?: number;
  matchReasons?: MatchReason[];
}

// Collections
export interface Collection {
  id: string;
  title: string;
  type: 'MOODBOARD' | 'REFERENCES' | 'IDEAS' | 'SAVED_CREATORS';
  itemCount: number;
  coverUrls: string[];
  isPublic: boolean;
}

export interface CollectionItemDetail {
  id: string;
  postId?: string | null;
  profileId?: string | null;
  mediaUrl?: string | null;
  note?: string | null;
  createdAt: string;
  post?: {
    id: string;
    title?: string | null;
    type: string;
    authorUsername?: string | null;
  } | null;
  profile?: {
    id: string;
    username: string;
    displayName: string;
    avatarUrl?: string | null;
  } | null;
}

export interface CollectionDetail extends Collection {
  items: CollectionItemDetail[];
}

// Connect
export interface Match {
  id: string;
  matchedAt: string;
  user: ProfileSummary;
}

export interface Conversation {
  id: string;
  participant: ProfileSummary;
  lastMessage?: string | null;
  lastMessageAt?: string | null;
  unreadCount: number;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  body: string;
  createdAt: string;
}

// Onboarding
export interface OnboardingData {
  disciplines: string[];
  interests: string[];
  goals: string[];
  preferredFormats: string[];
  displayName?: string;
  username?: string;
  bio?: string;
  location?: string;
  avatarUrl?: string;
}

// API
export interface ApiError {
  statusCode: number;
  message: string | string[];
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  nextCursor?: string | null;
  hasMore: boolean;
}

// Search
export interface SearchWorkResult {
  id: string;
  title: string;
  description?: string | null;
  tags: string[];
  mediaUrl?: string | null;
  thumbnailUrl?: string | null;
  mediaType?: string | null;
  profile: ProfileSummary;
}

export interface SearchOpportunityResult {
  id: string;
  type: PostType;
  title?: string | null;
  body?: string | null;
  tags: string[];
  publishedAt?: string | null;
  author: ProfileSummary | null;
}

export interface SearchResponse {
  people: ProfileSummary[];
  works: SearchWorkResult[];
  posts: FeedPost[];
  collections: Collection[];
  opportunities: SearchOpportunityResult[];
  suggestions: string[];
  tags?: string[];
}

export interface SearchAutocompleteResult {
  queries: string[];
  people: ProfileSummary[];
  tags: string[];
}

export interface SearchFilters {
  q?: string;
  disciplines?: string[];
  location?: string;
  contentType?: string;
  experienceTier?: string;
  format?: string;
  language?: string;
  style?: string;
  sortBy?: 'recent' | 'affinity';
}

// Social
export interface PostComment {
  id: string;
  body: string;
  createdAt: string;
  author: ProfileSummary | null;
}

export interface CollaborationItem {
  id: string;
  status: 'PENDING' | 'ACCEPTED' | 'DECLINED' | 'CANCELLED';
  message?: string | null;
  createdAt: string;
  direction?: 'received' | 'sent';
  partner: ProfileSummary | null;
}

export interface CollaborationInbox {
  received: CollaborationItem[];
  sent: CollaborationItem[];
}

export interface SocialActivityItem {
  id: string;
  type: string;
  title: string;
  subtitle?: string;
  createdAt: string;
  actor?: ProfileSummary | null;
  postId?: string;
  profileId?: string;
  username?: string;
}

export interface NotificationItem {
  id: string;
  type: string;
  title: string;
  body?: string | null;
  data?: Record<string, unknown>;
  readAt?: string | null;
  createdAt: string;
}

// Retention
export interface RetentionCheckInResult {
  streak: number;
  streakExtended: boolean;
  isNewStreakDay: boolean;
  welcomeMessage?: string | null;
  hoursAway?: number;
}

export interface RetentionSummary {
  newFollowers: number;
  newLikes: number;
  newComments: number;
  newMatches: number;
  newOpportunities: number;
  unreadNotifications: number;
  savedCount: number;
}

export interface RetentionSuggestedAction {
  id: string;
  label: string;
  reason: string;
  route: string;
}

export interface RetentionWeeklyPulse {
  interactions: number;
  postsViewed: number;
  saves: number;
  collaborations: number;
}

/** Professional profile/completeness signals (Entrega 10) — not gamified XP. */
export interface GrowthProgressSignal {
  id: string;
  label: string;
  detail: string;
  complete: boolean;
  route?: string;
}

export interface GrowthProgress {
  score: number;
  signals: GrowthProgressSignal[];
  headline: string;
}

export interface GrowthDigest {
  periodKey: string;
  title: string;
  lines: string[];
  cta?: { label: string; route: string };
}

export interface RetentionHome {
  checkIn: RetentionCheckInResult;
  summary: RetentionSummary;
  dailyPicks: {
    profiles: DiscoverCard[];
    posts: FeedPost[];
    dateKey: string;
  };
  savedHighlights: FeedPost[];
  suggestedActions: RetentionSuggestedAction[];
  weeklyPulse: RetentionWeeklyPulse;
  /** Entrega 10 — progreso profesional + digest semanal */
  progress?: GrowthProgress;
  digest?: GrowthDigest;
}

// Trust & moderation
export type ReportReason = 'SPAM' | 'HARASSMENT' | 'INAPPROPRIATE' | 'COPYRIGHT' | 'OTHER';
export type ReportTargetType = 'PROFILE' | 'POST' | 'USER' | 'SUPPORT';

export interface CreateReportPayload {
  targetType: ReportTargetType;
  targetId: string;
  reason: ReportReason;
  details?: string;
}

export interface BlockedUserItem {
  blockedAt: string;
  profile: ProfileSummary;
}

export interface VerificationStatus {
  isVerified: boolean;
  requestStatus: string | null;
}

// Admin panel
export type AdminUserRole = 'CREATOR' | 'MODERATOR' | 'ADMIN';
export type AdminUserStatus = 'ACTIVE' | 'SUSPENDED' | 'BANNED';
export type AdminReportStatus = 'OPEN' | 'REVIEWING' | 'RESOLVED' | 'DISMISSED';

export interface AdminMe {
  id: string;
  email: string;
  role: AdminUserRole;
  status: AdminUserStatus;
  profile?: { username: string; displayName: string } | null;
}

export interface AdminStats {
  users: number;
  posts: number;
  matches: number;
  openReports: number;
  swipes: number;
  newUsersWeek: number;
  newPostsWeek: number;
  pendingVerifications: number;
  pendingCollabs: number;
  notificationsWeek: number;
  activeUsersWeek: number;
  reportsByReason: { reason: string; count: number }[];
  reportsByStatus: { status: string; count: number }[];
}

export interface AdminUserListItem {
  id: string;
  email: string;
  role: AdminUserRole;
  status: AdminUserStatus;
  createdAt: string;
  lastActiveAt?: string | null;
  activeStreak?: number;
  profile?: {
    id: string;
    username: string;
    displayName: string;
    isVerified: boolean;
    avatarUrl?: string | null;
  } | null;
}

export interface AdminUserDetail extends AdminUserListItem {
  onboardingCompleted: boolean;
  profile: {
    id: string;
    username: string;
    displayName: string;
    bio?: string | null;
    disciplines: string[];
    isVerified: boolean;
    visibility: string;
    reputationScore: number;
    reputationTier: string;
  } | null;
  stats: {
    posts: number;
    followers: number;
    following: number;
    reportsAgainst: number;
    reportsFiled: number;
    collabsSent: number;
    collabsReceived: number;
  };
  verificationRequest: {
    id: string;
    status: string;
    message?: string | null;
    createdAt: string;
  } | null;
  recentPosts: Array<{
    id: string;
    type: string;
    title?: string | null;
    visibility: string;
    createdAt: string;
  }>;
}

export interface AdminPostItem {
  id: string;
  type: string;
  title?: string | null;
  body?: string | null;
  visibility: string;
  tags: string[];
  createdAt: string;
  likeCount: number;
  commentCount: number;
  mediaUrl?: string | null;
  author: {
    id: string;
    profile?: { username: string; displayName: string } | null;
  };
}

export interface AdminReportItem {
  id: string;
  targetType: string;
  targetId: string;
  reason: string;
  details?: string | null;
  status: AdminReportStatus;
  createdAt: string;
  reporter: {
    email: string;
    profile?: { username: string } | null;
  };
}

export interface AdminVerificationRequest {
  id: string;
  status: string;
  message?: string | null;
  createdAt: string;
  user: {
    id: string;
    email: string;
    profile?: {
      id: string;
      username: string;
      displayName: string;
      avatarUrl?: string | null;
      disciplines: string[];
      isVerified: boolean;
    } | null;
  };
}

export interface AdminCollaborationItem {
  id: string;
  status: string;
  message?: string | null;
  createdAt: string;
  from: { id: string; email: string; profile?: { username: string; displayName: string } | null };
  to: { id: string; email: string; profile?: { username: string; displayName: string } | null };
}

export interface AdminTag {
  id: string;
  slug: string;
  name: string;
  category?: string | null;
  createdAt: string;
}

export interface AdminPlatformSettings {
  platformName: string;
  maintenanceMode: boolean;
  allowRegistration: boolean;
  maxReportsPerDay: number;
  requireEmailVerification: boolean;
  featuredDisciplines: string[];
  [key: string]: unknown;
}

export interface AdminNotificationItem {
  id: string;
  type: string;
  title: string;
  body?: string | null;
  readAt?: string | null;
  createdAt: string;
  user?: { email: string; profile?: { username: string } | null } | null;
}

export interface AdminPaginated<T> {
  data: T[];
  total: number;
  page: number;
  totalPages?: number;
}

// Scelu 2.0
export type {
  SceluPlusId,
  SceluFeatureFlags,
  CreativeCareerGoal,
  CreativeCommercialIntent,
  CollaborationAvailability,
  CreativeActivityPace,
  CareerAmbition,
  CreativeIntentProfile,
  CreativeIntentUpdate,
  CreativeIntentSignal,
  CreativeDNA,
  CreativeDnaSeeds,
  CreativeDnaDocument,
  SceluPlusDefinition,
  AsiVariableId,
  AsiVariableWeight,
  ArtistSignatureIndex,
} from './scelu';
export { ASI_VARIABLE_WEIGHTS_V1 } from './scelu';
