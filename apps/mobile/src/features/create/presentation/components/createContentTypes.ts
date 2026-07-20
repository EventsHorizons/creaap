import type { PostType } from '@creaap/types';
import type { AppIconName } from '@design-system/icons';

export type CreateContentKind =
  | 'photo'
  | 'video'
  | 'audio'
  | 'work'
  | 'post'
  | 'project'
  | 'collab'
  | 'event'
  | 'reference';

export type CreateContentOption = {
  id: CreateContentKind;
  label: string;
  subtitle: string;
  icon: AppIconName;
  postType: PostType;
  mediaType?: 'IMAGE' | 'VIDEO' | 'AUDIO';
  needsMedia: boolean;
  optionalMedia?: boolean;
};

export const CREATE_CONTENT_OPTIONS: CreateContentOption[] = [
  {
    id: 'photo',
    label: 'Foto',
    subtitle: 'Imagen para tu feed',
    icon: 'image-outline',
    postType: 'IMAGE',
    mediaType: 'IMAGE',
    needsMedia: true,
  },
  {
    id: 'video',
    label: 'Video',
    subtitle: 'Clips y piezas en movimiento',
    icon: 'videocam-outline',
    postType: 'VIDEO',
    mediaType: 'VIDEO',
    needsMedia: true,
  },
  {
    id: 'audio',
    label: 'Audio',
    subtitle: 'Música, voz o sonido',
    icon: 'play',
    postType: 'AUDIO',
    mediaType: 'AUDIO',
    needsMedia: true,
  },
  {
    id: 'work',
    label: 'Obra',
    subtitle: 'Tu pieza creativa',
    icon: 'sparkles',
    postType: 'IMAGE',
    mediaType: 'IMAGE',
    needsMedia: true,
  },
  {
    id: 'post',
    label: 'Publicación',
    subtitle: 'Texto con media opcional',
    icon: 'document-text-outline',
    postType: 'TEXT',
    optionalMedia: true,
    needsMedia: false,
  },
  {
    id: 'project',
    label: 'Proyecto',
    subtitle: 'Idea o trabajo en curso',
    icon: 'briefcase-outline',
    postType: 'PROJECT',
    needsMedia: false,
  },
  {
    id: 'collab',
    label: 'Colaboración',
    subtitle: 'Buscas creativos',
    icon: 'handshake',
    postType: 'CALL',
    needsMedia: false,
  },
  {
    id: 'event',
    label: 'Evento',
    subtitle: 'Convocatoria o fecha',
    icon: 'bell',
    postType: 'CALL',
    needsMedia: false,
  },
  {
    id: 'reference',
    label: 'Referencia',
    subtitle: 'Inspiración visual',
    icon: 'bookmark',
    postType: 'TEXT',
    mediaType: 'IMAGE',
    optionalMedia: true,
    needsMedia: false,
  },
];

export const SUGGESTED_TAGS = [
  'digital',
  'pintura',
  'fotografía',
  'música',
  'diseño',
  'ilustración',
  '3D',
  'moda',
  'colaboración',
  'experimental',
];

export function getContentOption(id: CreateContentKind): CreateContentOption {
  return CREATE_CONTENT_OPTIONS.find((o) => o.id === id) ?? CREATE_CONTENT_OPTIONS[4];
}
