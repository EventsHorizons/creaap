import React, { useMemo } from 'react';
import { Platform } from 'react-native';
import type { SvgProps } from 'react-native-svg';
import {
  Archive,
  ArrowRight,
  Bell,
  Bookmark,
  BookmarkCircleSolid,
  BookmarkSolid,
  ChatBubble,
  CheckCircleSolid,
  Community,
  Compass,
  Eye,
  FireFlame,
  Group,
  Heart,
  HeartSolid,
  Lock,
  MapPin,
  MediaImage,
  MediaImageList,
  MediaVideo,
  MoreVert,
  NavArrowDown,
  NavArrowLeft,
  NavArrowRight,
  Page,
  Palette,
  Play,
  Plus,
  Search,
  Send,
  Settings,
  ShareAndroid,
  ShareIos,
  Shield,
  Sparks,
  StatsReport,
  Suitcase,
  UserCircle,
  UserPlus,
  Xmark,
} from 'iconoir-react-native';
import { useTheme } from '@design-system/theme/ThemeContext';
import { icon as iconTokens } from '@design-system/theme';

export { ICON_STROKE } from './icon-system';
import { ICON_STROKE } from './icon-system';

type IconComponent = React.ComponentType<SvgProps>;

export type CursorIconName =
  | 'compass'
  | 'layers'
  | 'message-circle'
  | 'more-vertical'
  | 'archive'
  | 'bell'
  | 'plus'
  | 'settings'
  | 'arrow-left'
  | 'arrow-right'
  | 'x'
  | 'bookmark'
  | 'bookmark-filled'
  | 'bookmark-check'
  | 'heart'
  | 'handshake'
  | 'user-plus'
  | 'sparkles'
  | 'users'
  | 'image'
  | 'chevron-down'
  | 'chevron-right'
  | 'circle-check'
  | 'map-pin'
  | 'play'
  | 'send'
  | 'search'
  | 'share'
  | 'video'
  | 'file-text'
  | 'flame'
  | 'bar-chart-2'
  | 'briefcase'
  | 'user'
  | 'shield'
  | 'lock'
  | 'eye'
  | 'palette';

const ShareIcon: IconComponent = Platform.OS === 'ios' ? ShareIos : ShareAndroid;

const ICON_MAP: Record<CursorIconName, IconComponent> = {
  compass: Compass,
  layers: MediaImageList,
  'message-circle': ChatBubble,
  'more-vertical': MoreVert,
  archive: Archive,
  bell: Bell,
  plus: Plus,
  settings: Settings,
  'arrow-left': NavArrowLeft,
  'arrow-right': ArrowRight,
  x: Xmark,
  bookmark: Bookmark,
  'bookmark-filled': BookmarkSolid,
  'bookmark-check': BookmarkCircleSolid,
  heart: Heart,
  handshake: Community,
  'user-plus': UserPlus,
  sparkles: Sparks,
  users: Group,
  image: MediaImage,
  'chevron-down': NavArrowDown,
  'chevron-right': NavArrowRight,
  'circle-check': CheckCircleSolid,
  'map-pin': MapPin,
  play: Play,
  send: Send,
  search: Search,
  share: ShareIcon,
  video: MediaVideo,
  'file-text': Page,
  flame: FireFlame,
  'bar-chart-2': StatsReport,
  briefcase: Suitcase,
  user: UserCircle,
  shield: Shield,
  lock: Lock,
  eye: Eye,
  palette: Palette,
};

const FILLED_OVERRIDES: Partial<Record<CursorIconName, IconComponent>> = {
  heart: HeartSolid,
  bookmark: BookmarkSolid,
  'bookmark-filled': BookmarkSolid,
};

export const TabIcons = {
  discover: 'compass' as CursorIconName,
  feed: 'layers' as CursorIconName,
  connect: 'message-circle' as CursorIconName,
  library: 'archive' as CursorIconName,
  profile: 'user' as CursorIconName,
  create: 'sparkles' as CursorIconName,
  settings: 'settings' as CursorIconName,
  search: 'search' as CursorIconName,
  back: 'arrow-left' as CursorIconName,
  close: 'x' as CursorIconName,
  bookmark: 'bookmark' as CursorIconName,
  bookmarkFilled: 'bookmark-filled' as CursorIconName,
  sparkles: 'sparkles' as CursorIconName,
  people: 'users' as CursorIconName,
  image: 'image' as CursorIconName,
};

export type IconTone = 'primary' | 'secondary' | 'inverse' | 'brand' | 'destructive';

interface CursorIconProps {
  name: CursorIconName;
  size?: number;
  color?: string;
  tone?: IconTone;
  strokeWidth?: number;
  filled?: boolean;
}

function resolveIconComponent(name: CursorIconName, filled?: boolean): IconComponent {
  if (filled && FILLED_OVERRIDES[name]) {
    return FILLED_OVERRIDES[name]!;
  }
  return ICON_MAP[name] ?? MediaImageList;
}

export function CursorIcon({
  name,
  size = iconTokens.sm,
  color,
  tone = 'primary',
  strokeWidth = ICON_STROKE,
  filled,
}: CursorIconProps) {
  const { theme } = useTheme();
  const IconComponent = useMemo(() => resolveIconComponent(name, filled), [name, filled]);

  const resolvedColor =
    color ??
    (tone === 'secondary'
      ? theme.monoMetadata
      : tone === 'inverse'
        ? theme.onBrand
        : tone === 'brand'
          ? theme.brandAccent
          : tone === 'destructive'
            ? theme.destructive
            : theme.primaryText);

  return (
    <IconComponent
      width={size}
      height={size}
      color={resolvedColor}
      strokeWidth={strokeWidth}
    />
  );
}
