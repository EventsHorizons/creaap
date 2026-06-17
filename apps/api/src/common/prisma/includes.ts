/** Narrow Prisma includes to reduce JSON payload and DB I/O. */

export const reputationSelect = { select: { score: true, tier: true } } as const;

export const mediaAssetSelect = {
  select: { url: true, thumbnailUrl: true, type: true },
} as const;

export const profileWithReputationInclude = {
  include: { reputation: reputationSelect },
} as const;

export const authorWithProfileInclude = {
  include: { profile: profileWithReputationInclude },
} as const;

export const feedPostInclude = (userId: string) => ({
  author: authorWithProfileInclude,
  mediaAsset: mediaAssetSelect,
  saves: { where: { userId }, select: { id: true } },
  likes: { where: { userId }, select: { id: true } },
  _count: { select: { likes: true, comments: true } },
});
