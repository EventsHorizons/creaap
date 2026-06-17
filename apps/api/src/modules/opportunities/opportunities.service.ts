import { Injectable } from '@nestjs/common';
import { prisma } from '../../prisma/prisma.service';
import { toProfileSummary } from '../../common/utils/profile.mapper';

@Injectable()
export class OpportunitiesService {
  async list(limit = 20) {
    const posts = await prisma.post.findMany({
      where: {
        type: { in: ['PROJECT', 'CALL'] },
        visibility: 'PUBLIC',
        publishedAt: { not: null },
      },
      include: {
        author: { include: { profile: { include: { reputation: true } } } },
        mediaAsset: true,
      },
      orderBy: { publishedAt: 'desc' },
      take: limit,
    });

    return posts.map((post) => ({
      id: post.id,
      type: post.type,
      title: post.title,
      body: post.body,
      tags: post.tags,
      publishedAt: post.publishedAt?.toISOString(),
      author: post.author.profile
        ? toProfileSummary({ ...post.author.profile, reputation: post.author.profile.reputation })
        : null,
    }));
  }
}
