import { Injectable } from '@nestjs/common';

import { prisma } from '../../prisma/prisma.service';

import { RecommendationService } from '../recommendations/recommendation.service';



@Injectable()

export class CollectionsService {

  constructor(private recommendations: RecommendationService) {}



  async list(userId: string) {

    const collections = await prisma.collection.findMany({

      where: { ownerId: userId },

      include: {

        items: { take: 4, orderBy: { sortOrder: 'asc' } },

        _count: { select: { items: true } },

      },

      orderBy: { updatedAt: 'desc' },

    });



    return collections.map((c) => ({

      id: c.id,

      title: c.title,

      type: c.type,

      itemCount: c._count.items,

      coverUrls: c.items.map((i) => i.mediaUrl).filter(Boolean) as string[],

      isPublic: c.isPublic,

    }));

  }



  async addItem(

    userId: string,

    collectionId: string,

    data: { postId?: string; profileId?: string; mediaUrl?: string; note?: string },

  ) {

    const collection = await prisma.collection.findFirst({

      where: { id: collectionId, ownerId: userId },

    });

    if (!collection) return null;



    const item = await prisma.collectionItem.create({

      data: { collectionId, ...data },

    });



    await prisma.collection.update({

      where: { id: collectionId },

      data: { updatedAt: new Date() },

    });



    if (data.profileId) {

      await this.recommendations.trackProfileSave(userId, data.profileId);

    }



    return item;

  }

  async removeItemByTarget(
    userId: string,
    data: { profileId?: string; postId?: string },
  ): Promise<boolean> {
    if (!data.profileId && !data.postId) return false;

    const collections = await prisma.collection.findMany({
      where: { ownerId: userId },
      select: { id: true },
    });
    if (!collections.length) return false;

    const collectionIds = collections.map((c) => c.id);
    const where = {
      collectionId: { in: collectionIds },
      ...(data.profileId ? { profileId: data.profileId } : {}),
      ...(data.postId ? { postId: data.postId } : {}),
    };

    const deleted = await prisma.collectionItem.deleteMany({ where });
    if (deleted.count === 0) return false;

    await prisma.collection.updateMany({
      where: { id: { in: collectionIds } },
      data: { updatedAt: new Date() },
    });

    return true;
  }

  async isProfileSaved(userId: string, profileId: string): Promise<boolean> {
    const item = await prisma.collectionItem.findFirst({
      where: {
        profileId,
        collection: { ownerId: userId },
      },
      select: { id: true },
    });
    return !!item;
  }

  async getSavedProfileIds(userId: string, profileIds: string[]): Promise<Set<string>> {
    if (!profileIds.length) return new Set();

    const items = await prisma.collectionItem.findMany({
      where: {
        profileId: { in: profileIds },
        collection: { ownerId: userId },
      },
      select: { profileId: true },
    });

    return new Set(items.map((i) => i.profileId).filter(Boolean) as string[]);
  }

}

