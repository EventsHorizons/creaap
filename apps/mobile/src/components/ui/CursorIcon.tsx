import React from 'react';
import type { LucideIcon } from 'lucide-react-native';
import {
  ArrowLeft,
  Archive,
  Bell,
  Bookmark,
  BookmarkCheck,
  Briefcase,
  ChevronDown,
  ChevronRight,
  CircleCheck,
  Compass,
  Eye,
  BarChart2,
  FileText,
  Flame,
  Handshake,
  Heart,
  Image as ImageIcon,
  Layers,
  Lock,
  MapPin,
  MessageCircle,
  MoreVertical,
  Palette,
  Play,
  Plus,
  Send,
  Search,
  Settings,
  Share2,
  Shield,
  Sparkles,
  User,
  UserPlus,
  Users,
  Video,
  X,
} from 'lucide-react-native';
import { useTheme } from '@/theme/ThemeContext';
import { icon as iconTokens } from '@/theme';

export const ICON_STROKE = 1.5 as const;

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

const ICON_MAP: Record<CursorIconName, LucideIcon> = {
  compass: Compass,
  layers: Layers,
  'message-circle': MessageCircle,
  'more-vertical': MoreVertical,
  archive: Archive,
  bell: Bell,
  plus: Plus,
  settings: Settings,
  'arrow-left': ArrowLeft,
  x: X,
  bookmark: Bookmark,
  'bookmark-filled': Bookmark,
  'bookmark-check': BookmarkCheck,
  heart: Heart,
  handshake: Handshake,
  'user-plus': UserPlus,
  sparkles: Sparkles,
  users: Users,
  image: ImageIcon,
  'chevron-down': ChevronDown,
  'chevron-right': ChevronRight,
  'circle-check': CircleCheck,
  'map-pin': MapPin,
  play: Play,
  send: Send,
  search: Search,
  share: Share2,
  video: Video,
  'file-text': FileText,
  flame: Flame,
  'bar-chart-2': BarChart2,
  briefcase: Briefcase,
  user: User,
  shield: Shield,
  lock: Lock,
  eye: Eye,
  palette: Palette,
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

export function CursorIcon({
  name,
  size = iconTokens.sm,
  color,
  tone = 'primary',
  strokeWidth = ICON_STROKE,
  filled,
}: CursorIconProps) {
  const { theme } = useTheme();
  const IconComponent = ICON_MAP[name] ?? Layers;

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
      size={size}
      color={resolvedColor}
      strokeWidth={strokeWidth}
      fill={filled || name === 'bookmark-filled' ? resolvedColor : 'none'}
    />
  );
}
