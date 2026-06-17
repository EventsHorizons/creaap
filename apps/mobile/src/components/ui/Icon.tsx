import { CursorIcon, TabIcons, type CursorIconName } from './CursorIcon';
import { icon } from '@/theme';

export { CursorIcon, TabIcons, ICON_STROKE, type CursorIconName, type IconTone } from './CursorIcon';

/** Legacy ionicon name → Cursor icon */
const LEGACY_ALIASES: Record<string, CursorIconName> = {
  'chevron-forward': 'chevron-right',
  'chevron-down': 'chevron-down',
  'checkmark-circle': 'circle-check',
  'location-outline': 'map-pin',
  'image-outline': 'image',
  'videocam-outline': 'video',
  'document-text-outline': 'file-text',
  'briefcase-outline': 'briefcase',
  play: 'play',
  send: 'send',
};

export type AppIconName = CursorIconName | keyof typeof LEGACY_ALIASES | (typeof TabIcons)[keyof typeof TabIcons];

interface AppIconProps {
  name: AppIconName;
  size?: number;
  color?: string;
}

/** Unified icon — Lucide, stroke 1.5, Cursor aesthetic */
export function AppIcon({ name, size = icon.sm, color }: AppIconProps) {
  const resolved: CursorIconName =
    name in LEGACY_ALIASES
      ? LEGACY_ALIASES[name as keyof typeof LEGACY_ALIASES]
      : (name as CursorIconName);

  return <CursorIcon name={resolved} size={size} color={color} tone={color ? undefined : 'secondary'} />;
}
