import { Platform } from 'react-native';

/** Shared FlatList tuning — reduces layout thrash in dense feeds */
export const LIST_PERFORMANCE_PROPS = {
  initialNumToRender: 8,
  maxToRenderPerBatch: 8,
  windowSize: 7,
  updateCellsBatchingPeriod: 50,
  removeClippedSubviews: Platform.OS !== 'web',
} as const;

export const FEED_LIST_PERFORMANCE_PROPS = {
  initialNumToRender: 6,
  maxToRenderPerBatch: 8,
  windowSize: 7,
  updateCellsBatchingPeriod: 50,
  removeClippedSubviews: Platform.OS !== 'web',
} as const;

export const NOTIFICATIONS_LIST_PERFORMANCE_PROPS = {
  initialNumToRender: 12,
  maxToRenderPerBatch: 10,
  windowSize: 9,
  updateCellsBatchingPeriod: 50,
  removeClippedSubviews: Platform.OS !== 'web',
} as const;
