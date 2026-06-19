import { PrismaClient } from '@prisma/client';
import { DEMO_SUPABASE_AUTH, syncDemoSupabaseAuth } from './lib/syncDemoSupabaseAuth';

async function main() {
  const prisma = new PrismaClient();

  try {
    const result = await syncDemoSupabaseAuth(prisma);

    if (!result) {
      process.exit(0);
    }

    console.log('\n✓ Demo user synced with Supabase Auth');
    console.log(`  Email:    ${DEMO_SUPABASE_AUTH.email}`);
    console.log(`  Password: ${DEMO_SUPABASE_AUTH.password}`);
    console.log(`  authId:   ${result.authId}`);
    console.log(`  Prisma:   ${result.prismaUserId}`);
    console.log(`  Created:  ${result.created ? 'yes (new Auth user)' : 'no (linked existing)'}`);
    console.log('  Mode:     Supabase Auth only (legacy passwordHash cleared)');
    console.log('\nLogin via Supabase Auth in the mobile app.');
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((err: unknown) => {
  console.error('\n✗ Supabase demo sync failed:', err instanceof Error ? err.message : err);
  process.exit(1);
});
