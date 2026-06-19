import { PrismaClient } from '@prisma/client';

import { syncSupabaseAuthUser, type SupabaseAuthUserSpec } from './lib/syncDemoSupabaseAuth';



const NEW_USERS: Array<

  SupabaseAuthUserSpec & {

    bio: string;

    location: string;

    disciplines: string[];

  }

> = [

  {

    email: 'lucia@creaap.app',

    password: 'lucia12345',

    displayName: 'Lucía Fernández',

    username: 'lucia_fernandez',

    bio: 'Fotógrafa de retrato y lifestyle. Busco colaboraciones con marcas independientes y otros creativos.',

    location: 'Valencia, ES',

    disciplines: ['Fotografía', 'Retrato'],

  },

  {

    email: 'pablo@creaap.app',

    password: 'pablo12345',

    displayName: 'Pablo Rivas',

    username: 'pablo_rivas',

    bio: 'Ilustrador digital y diseñador gráfico. Especializado en identidad visual y editoriales culturales.',

    location: 'Sevilla, ES',

    disciplines: ['Ilustración', 'Diseño gráfico'],

  },

];



async function ensurePrismaUser(

  prisma: PrismaClient,

  user: (typeof NEW_USERS)[number],

) {

  return prisma.user.upsert({

    where: { email: user.email },

    create: {

      email: user.email,

      onboardingCompleted: true,

      profile: {

        create: {

          username: user.username,

          displayName: user.displayName,

          bio: user.bio,

          location: user.location,

          disciplines: user.disciplines,

          interests: user.disciplines.map((d) => d.toLowerCase()),

          goals: ['colaborar', 'visibilidad'],

          preferredFormats: ['imagen', 'video'],

          reputation: { create: { score: 52 } },

        },

      },

      collections: {

        create: [

          { title: 'Inspiración', type: 'MOODBOARD' },

          { title: 'Referencias', type: 'REFERENCES' },

        ],

      },

    },

    update: {

      onboardingCompleted: true,

      profile: {

        upsert: {

          create: {

            username: user.username,

            displayName: user.displayName,

            bio: user.bio,

            location: user.location,

            disciplines: user.disciplines,

            interests: user.disciplines.map((d) => d.toLowerCase()),

            goals: ['colaborar', 'visibilidad'],

            preferredFormats: ['imagen', 'video'],

            reputation: { create: { score: 52 } },

          },

          update: {

            displayName: user.displayName,

            bio: user.bio,

            location: user.location,

            disciplines: user.disciplines,

          },

        },

      },

    },

    select: { id: true, email: true },

  });

}



async function main() {

  const prisma = new PrismaClient();



  try {

    console.log('\n=== Creando 2 usuarios Supabase ===\n');



    for (const user of NEW_USERS) {

      await ensurePrismaUser(prisma, user);

      const result = await syncSupabaseAuthUser(prisma, user, { supabaseOnly: true });



      if (!result) {

        console.log(`⚠ ${user.email} — Supabase env missing, Prisma user created only`);

        continue;

      }



      console.log(`✓ ${user.displayName}`);

      console.log(`  Email:    ${user.email}`);

      console.log(`  Password: ${user.password}`);

      console.log(`  Username: @${user.username}`);

      console.log(`  authId:   ${result.authId}`);

      console.log(`  Prisma:   ${result.prismaUserId}`);

      console.log(`  Auth:     ${result.created ? 'creado en Supabase' : 'vinculado existente'}`);

      console.log('');

    }



    console.log('Login en la app con Supabase Auth (http://localhost:8081)\n');

  } finally {

    await prisma.$disconnect();

  }

}



main().catch((err: unknown) => {

  console.error('\n✗ Error:', err instanceof Error ? err.message : err);

  process.exit(1);

});

