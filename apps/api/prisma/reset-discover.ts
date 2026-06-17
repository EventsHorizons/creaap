import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const user = await prisma.user.findUnique({ where: { email: 'demo@creaap.app' } });
  if (!user) {
    console.log('Demo user not found.');
    return;
  }

  const swipes = await prisma.swipe.deleteMany({ where: { actorId: user.id } });
  const events = await prisma.recommendationEvent.deleteMany({ where: { userId: user.id } });

  console.log(`Reset discover queue for demo user: ${swipes.count} swipes, ${events.count} events removed.`);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
