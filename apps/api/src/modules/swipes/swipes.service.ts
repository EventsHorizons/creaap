import { Injectable } from '@nestjs/common';

import { SwipeDirection } from '@prisma/client';

import { prisma } from '../../prisma/prisma.service';

import { CreateSwipeDto } from './dto/swipe.dto';

import { normalizeUserPair } from '../../common/utils/profile.mapper';

import { RecommendationService } from '../recommendations/recommendation.service';



@Injectable()

export class SwipesService {

  constructor(private recommendations: RecommendationService) {}



  async create(actorId: string, dto: CreateSwipeDto) {

    const swipe = await prisma.swipe.upsert({

      where: {

        actorId_targetId_targetType: {

          actorId,

          targetId: dto.targetId,

          targetType: dto.targetType,

        },

      },

      create: {

        actorId,

        targetId: dto.targetId,

        targetType: dto.targetType,

        direction: dto.direction,

        dwellMs: dto.dwellMs,

      },

      update: {

        direction: dto.direction,

        dwellMs: dto.dwellMs,

      },

    });



    const targetProfile =

      dto.targetType === 'PROFILE'

        ? await prisma.profile.findUnique({

            where: { id: dto.targetId },

            select: {

              disciplines: true,

              interests: true,

              goals: true,

              preferredFormats: true,

              skills: true,

            },

          })

        : null;



    const metadata = targetProfile

      ? this.recommendations.buildProfileEventMetadata(targetProfile)

      : { tags: [] as string[] };



    await prisma.recommendationEvent.create({

      data: {

        userId: actorId,

        eventType:

          dto.direction === SwipeDirection.RIGHT_PROFILE_LIKE

            ? 'PROFILE_LIKE'

            : 'CONTENT_INTEREST',

        entityType: dto.targetType,

        entityId: dto.targetId,

        metadata: {

          ...metadata,

          dwellMs: dto.dwellMs,

        },

      },

    });



    this.recommendations.invalidateTaste(actorId);



    let isMatch = false;

    let matchId: string | undefined;



    if (dto.direction === SwipeDirection.RIGHT_PROFILE_LIKE && dto.targetType === 'PROFILE') {

      const profileForMatch = await prisma.profile.findUnique({ where: { id: dto.targetId } });

      if (profileForMatch && profileForMatch.userId !== actorId) {

        const reciprocal = await prisma.swipe.findFirst({

          where: {

            actorId: profileForMatch.userId,

            targetId: (await prisma.profile.findUnique({ where: { userId: actorId } }))?.id,

            targetType: 'PROFILE',

            direction: SwipeDirection.RIGHT_PROFILE_LIKE,

          },

        });



        if (reciprocal) {

          const [userAId, userBId] = normalizeUserPair(actorId, profileForMatch.userId);

          const match = await prisma.match.upsert({

            where: { userAId_userBId: { userAId, userBId } },

            create: { userAId, userBId },

            update: {},

          });

          isMatch = true;

          matchId = match.id;



          await prisma.notification.createMany({

            data: [

              {

                userId: actorId,

                type: 'MATCH',

                title: '¡Match creativo!',

                body: `Conectaste con ${profileForMatch.displayName}`,

                data: { matchId: match.id, profileId: profileForMatch.id },

              },

              {

                userId: profileForMatch.userId,

                type: 'MATCH',

                title: '¡Match creativo!',

                body: 'Alguien conectó contigo',

                data: { matchId: match.id },

              },

            ],

          });

        }

      }

    }



    return { id: swipe.id, isMatch, matchId };

  }

}

