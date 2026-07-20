import React from 'react';
import { icon } from '@design-system/theme';
import {
  CursorIcon,
  TabIcons,
  type CursorIconName,
  type IconTone,
} from '@design-system/components/CursorIcon';
import { ICON_STROKE, iconSizes } from '@design-system/components/icon-system';
import { getIconEntry, type IconActionId, ICON_MAP, resolveGlyph } from './iconMap';

/** Legacy ionicon / alias → Cursor glyph */
const LEGACY_ALIASES: Record<string, CursorIconName> = {
  'chevron-forward': 'chevron-right',
  'chevron-down': 'chevron-down',
  'checkmark-circle': 'circle-check',
  check: 'circle-check',
  'location-outline': 'map-pin',
  'image-outline': 'image',
  'videocam-outline': 'video',
  'document-text-outline': 'file-text',
  'briefcase-outline': 'briefcase',
  play: 'play',
  send: 'send',
};

export type AppIconName =
  | CursorIconName
  | keyof typeof LEGACY_ALIASES
  | (typeof TabIcons)[keyof typeof TabIcons];

export type IconProps = {
  action?: IconActionId;
  name?: AppIconName;
  size?: number;
  color?: string;
  tone?: IconTone;
  strokeWidth?: number;
  filled?: boolean;
};

function resolveName(name: AppIconName): CursorIconName {
  if (name in LEGACY_ALIASES) {
    return LEGACY_ALIASES[name as keyof typeof LEGACY_ALIASES];
  }
  return name as CursorIconName;
}

/**
 * Icono oficial Scelu — único componente de consumo.
 * Iconoir solo se importa en `ui/CursorIcon.tsx`.
 */
export function Icon({
  action,
  name,
  size,
  color,
  tone,
  strokeWidth = ICON_STROKE,
  filled,
}: IconProps) {
  const entry = action ? getIconEntry(action) : null;
  // `name` gana si ambos: permite estados filled (bookmark-check) sobre action base.
  const glyph: CursorIconName = name
    ? resolveName(name)
    : entry
      ? entry.glyph
      : 'layers';

  const resolvedSize = size ?? (entry ? iconSizes[entry.sizeDefault] : icon.sm);

  return (
    <CursorIcon
      name={glyph}
      size={resolvedSize}
      color={color}
      tone={color ? undefined : tone ?? 'secondary'}
      strokeWidth={strokeWidth}
      filled={filled}
    />
  );
}

/** @deprecated Prefer `<Icon />` */
export function AppIcon({
  name,
  size = icon.sm,
  color,
}: {
  name: AppIconName;
  size?: number;
  color?: string;
}) {
  return <Icon name={name} size={size} color={color} tone={color ? undefined : 'secondary'} />;
}

export {
  CursorIcon,
  TabIcons,
  ICON_STROKE,
  ICON_MAP,
  resolveGlyph,
  getIconEntry,
  iconSizes,
  type CursorIconName,
  type IconTone,
  type IconActionId,
};
