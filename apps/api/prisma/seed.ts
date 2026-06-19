import { PrismaClient, MediaType, MediaStatus, PostType } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { syncDemoSupabaseAuth } from './lib/syncDemoSupabaseAuth';

const prisma = new PrismaClient();

const V = {
  blaze: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  escape: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
  fun: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
  joyride: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
  meltdown: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
  sintel: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
};

type SeedPost = {
  type: PostType;
  title: string;
  body: string;
  tags: string[];
  mediaUrl?: string;
  mediaType?: MediaType;
};

type SeedPortfolio = {
  title: string;
  description: string;
  tags: string[];
  mediaUrl: string;
  mediaType: MediaType;
};

type ShowcaseCreator = {
  email: string;
  username: string;
  displayName: string;
  bio: string;
  location: string;
  disciplines: string[];
  interests: string[];
  goals: string[];
  skills: string[];
  preferredFormats: string[];
  avatarUrl: string;
  coverUrl: string;
  introVideoUrl: string;
  isVerified: boolean;
  reputationScore: number;
  posts: SeedPost[];
  portfolio: SeedPortfolio[];
};

/** Cuenta demo para login rápido */
const DEMO_ACCOUNT = {
  email: 'demo@creaap.app',
  username: 'demo_creator',
  displayName: 'Demo Creator',
  bio: 'Cuenta demo para explorar Creaap. Desliza, descubre y conecta con creativos reales.',
  location: 'Madrid, ES',
  disciplines: ['Ilustración', 'Diseño'],
  interests: ['minimalismo', 'digital art'],
  goals: ['inspiración', 'colaborar'],
  avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
  coverUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1200&h=600&fit=crop',
  introVideoUrl: V.blaze,
};

/** Tres perfiles completos — campos distintos */
const SHOWCASE_CREATORS: ShowcaseCreator[] = [
  {
    email: 'elena@creaap.app',
    username: 'elena_reyes',
    displayName: 'Elena Reyes',
    bio: `Fotógrafa editorial y documental con base en Barcelona. Especializada en retrato íntimo, luz natural y narrativas visuales para moda independiente y cultura.

Publicada en i-D, Metal Magazine y Revista ICON. Mi trabajo explora la memoria, el cuerpo y la identidad a través de series fotográficas de largo formato.

Disponible para editoriales, campañas de marca con alma y proyectos documentales. También dirijo talleres de composición y dirección de arte para fotógrafos emergentes.

Busco colaboraciones con estilistas, directores de arte y marcas que valoren la autenticidad por encima del polish comercial.`,
    location: 'Barcelona, ES',
    disciplines: ['Fotografía', 'Dirección de arte'],
    interests: ['retrato', 'editorial', 'luz natural', 'documental', 'moda independiente'],
    goals: ['colaborar', 'oportunidades', 'visibilidad'],
    skills: ['Retrato', 'Editorial', 'Dirección de arte', 'Lightroom', 'Capture One'],
    preferredFormats: ['imagen', 'video', 'proyecto'],
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop',
    coverUrl: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=1200&h=600&fit=crop',
    introVideoUrl: V.escape,
    isVerified: true,
    reputationScore: 78,
    posts: [
      {
        type: 'IMAGE',
        title: 'Serie «Silencio dorado» — Retratos al amanecer',
        body: 'Ocho retratos capturados entre las 6:00 y 7:30 en la costa del Garraf. Luz lateral suave, grano analógico simulado y paleta cálida. Parte de un ensayo sobre la introspección matutina.',
        tags: ['retrato', 'editorial', 'luz natural', 'serie'],
        mediaUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1200&h=800&fit=crop',
        mediaType: MediaType.IMAGE,
      },
      {
        type: 'IMAGE',
        title: 'Behind the scenes — Sesión editorial AW25',
        body: 'Momentos entre toma y toma durante una sesión de 12 horas con equipo reducido: una model, un asistente de luz y yo con una Hasselblad 500C. La magia está en los descansos.',
        tags: ['bts', 'editorial', 'moda', 'fotografía'],
        mediaUrl: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200&h=800&fit=crop',
        mediaType: MediaType.IMAGE,
      },
      {
        type: 'VIDEO',
        title: 'Proceso creativo — De moodboard a set',
        body: 'Timelapse de 90 segundos mostrando cómo construyo un set de retrato: referencias, esquema de luz, pruebas Polaroid y resultado final. Música: ambient minimal.',
        tags: ['proceso', 'retrato', 'video', 'bts'],
        mediaUrl: V.meltdown,
        mediaType: MediaType.VIDEO,
      },
      {
        type: 'PROJECT',
        title: 'Colaboración — Campaña «Tierra viva» para marca slow fashion',
        body: 'Busco estilista y directora de arte para campaña de otoño 2026. Concepto: texturas orgánicas, modelos reales (no casting tradicional), locaciones naturales en Cataluña. Presupuesto editorial. 3 semanas de producción.',
        tags: ['colaboración', 'moda', 'editorial', 'proyecto'],
      },
    ],
    portfolio: [
      {
        title: 'Retrato — Lucía',
        description: 'Retrato editorial para Metal Magazine. Luz de ventana, 85mm f/1.4.',
        tags: ['retrato', 'editorial'],
        mediaUrl: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&h=1000&fit=crop',
        mediaType: MediaType.IMAGE,
      },
      {
        title: 'Documental — Barrio Gótico',
        description: 'Serie documental en blanco y negro sobre comercios centenarios de Barcelona.',
        tags: ['documental', 'bn'],
        mediaUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&h=600&fit=crop',
        mediaType: MediaType.IMAGE,
      },
      {
        title: 'Showreel 2025',
        description: 'Selección de trabajos editoriales y campañas de los últimos 18 meses.',
        tags: ['showreel', 'video'],
        mediaUrl: V.escape,
        mediaType: MediaType.VIDEO,
      },
    ],
  },
  {
    email: 'kai@creaap.app',
    username: 'kai_mendoza',
    displayName: 'Kai Mendoza',
    bio: `Productor musical, compositor y sound designer con estudio en Berlín. Creo paisajes sonoros que mezclan electrónica ambient, neo-soul y texturas acústicas grabadas en campo.

He compuesto para cortometrajes seleccionados en Sundance y Berlinale Shorts, además de producir EPs para artistas independientes de la escena europea. Mi enfoque: emoción primero, género después.

En el estudio trabajo con sintetizadores modulares, cajas de ritmos vintage y grabaciones de campo de ciudades, bosques y estaciones de tren. Cada proyecto empieza con una escucha profunda del brief emocional.

Abierto a colaboraciones con directores de cine, animadores, marcas con narrativa y artistas visuales que necesiten identidad sonora coherente. Remoto o presencial en EU.`,
    location: 'Berlin, DE',
    disciplines: ['Música', 'Producción'],
    interests: ['ambient', 'electronic', 'cine', 'sound design', 'neo-soul'],
    goals: ['colaborar', 'publicar obra', 'oportunidades'],
    skills: ['Producción', 'Composición', 'Sound design', 'Ableton', 'Modular synth'],
    preferredFormats: ['audio', 'video', 'proyecto'],
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    coverUrl: 'https://images.unsplash.com/photo-1598480336136-cff97d236169?w=1200&h=600&fit=crop',
    introVideoUrl: V.fun,
    isVerified: true,
    reputationScore: 82,
    posts: [
      {
        type: 'IMAGE',
        title: 'Estudio — Sesión nocturna «Midnight Textures»',
        body: 'Anoche terminé 6 pistas para un corto de animación. Cadena de señal: Prophet-6 → Strymon → UAD. La foto captura el momento exacto en que encontré el pad principal de la escena final.',
        tags: ['estudio', 'producción', 'synth', 'ambient'],
        mediaUrl: 'https://images.unsplash.com/photo-1598480336136-cff97d236169?w=1200&h=800&fit=crop',
        mediaType: MediaType.IMAGE,
      },
      {
        type: 'VIDEO',
        title: 'Snippet — BSO «Horizonte roto» (cortometraje)',
        body: 'Extracto de 45 segundos de la banda sonora original. Cuerdas sintéticas, field recordings de viento y piano preparado. Próximo estreno en festival.',
        tags: ['bso', 'cine', 'ambient', 'composición'],
        mediaUrl: V.sintel,
        mediaType: MediaType.VIDEO,
      },
      {
        type: 'IMAGE',
        title: 'Field recording — Estación Warschauer Straße',
        body: 'Grabación binaural de 3am: trenes, eco de túnel, conversaciones lejanas. Material raw para capa rítmica de próximo EP.',
        tags: ['field recording', 'berlin', 'sound design'],
        mediaUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&h=800&fit=crop',
        mediaType: MediaType.IMAGE,
      },
      {
        type: 'PROJECT',
        title: 'EP colaborativo — Buscando vocalista femenina R&B/Soul',
        body: 'Produciendo EP de 5 temas con estética «late night Berlin». Busco voz con rango medio-alto, letras en inglés o español. Split 50/50, distribución incluida. Demos bienvenidas.',
        tags: ['colaboración', 'música', 'EP', 'vocalista'],
      },
    ],
    portfolio: [
      {
        title: 'Modular jam — «Drift»',
        description: 'Improvisación de 8 minutos grabada en directo. Eurorack + tape delay.',
        tags: ['modular', 'ambient'],
        mediaUrl: V.fun,
        mediaType: MediaType.VIDEO,
      },
      {
        title: 'BSO — Fragmentos',
        description: 'Tres piezas compuestas para trilogía de cortometrajes sobre migración.',
        tags: ['bso', 'cine'],
        mediaUrl: 'https://images.unsplash.com/photo-1511379938545-c1f69419868d?w=800&h=600&fit=crop',
        mediaType: MediaType.IMAGE,
      },
      {
        title: 'Artwork — EP «Signal/Fade»',
        description: 'Portada y visualizer para EP independiente publicado en 2025.',
        tags: ['EP', 'artwork'],
        mediaUrl: 'https://images.unsplash.com/photo-1571330735065-4aa1789a25b0?w=800&h=800&fit=crop',
        mediaType: MediaType.IMAGE,
      },
    ],
  },
  {
    email: 'noa@creaap.app',
    username: 'noa_ishikawa',
    displayName: 'Noa Ishikawa',
    bio: `Motion designer y directora de animación con raíces en Tokio y base en Ciudad de México. Transformo identidades de marca en sistemas visuales en movimiento: logos vivos, transiciones con personalidad y piezas 3D con alma.

Más de 8 años trabajando con agencias boutique y startups tech. Especialidades: brand films de 15–60 segundos, loops para producto digital y title sequences con tipografía cinética.

Mi stack: After Effects, Cinema 4D, Blender, Figma y un cuaderno de bocetos que nunca me abandona. Creo que el motion design premium no grita — respira, acompaña y deja memoria.

Actualmente explorando la intersección entre motion y IA generativa como herramienta, no como atajo. Busco proyectos de rebranding, lanzamientos de producto y colaboraciones con ilustradores y músicos.`,
    location: 'Ciudad de México, MX',
    disciplines: ['Animación', 'Diseño'],
    interests: ['motion', 'branding', '3d', 'tipografía', 'tech'],
    goals: ['colaborar', 'visibilidad', 'comunidad'],
    skills: ['After Effects', 'Cinema 4D', 'Blender', 'Motion design', 'Art direction'],
    preferredFormats: ['video', 'imagen', 'proyecto'],
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
    coverUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&h=600&fit=crop',
    introVideoUrl: V.joyride,
    isVerified: true,
    reputationScore: 85,
    posts: [
      {
        type: 'VIDEO',
        title: 'Showreel 2025 — Motion & Brand Films',
        body: 'Compilación de 60 segundos con los proyectos más representativos del año: fintech, moda sostenible y cultura. Ritmo progresivo, tipografía custom y paletas sobrias.',
        tags: ['showreel', 'motion', 'branding', '2025'],
        mediaUrl: V.joyride,
        mediaType: MediaType.VIDEO,
      },
      {
        type: 'IMAGE',
        title: 'Frames — Identidad animada «Nébula Tech»',
        body: '12 frames clave del sistema de motion para startup de IA. Grid modular, morphing de logo y micro-interacciones para app. Proyecto de 6 semanas con equipo de 3.',
        tags: ['branding', 'motion', 'tech', 'ui'],
        mediaUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&h=800&fit=crop',
        mediaType: MediaType.IMAGE,
      },
      {
        type: 'IMAGE',
        title: 'Styleframes — Title sequence «Parallax»',
        body: 'Bocetos de alta fidelidad para secuencia de títulos de documental. Inspiración: arquitectura brutalista y tipografía suiza. Pendiente de animación final.',
        tags: ['title sequence', 'cine', 'styleframes'],
        mediaUrl: 'https://images.unsplash.com/photo-1558591710-4bfb4a13824f?w=1200&h=800&fit=crop',
        mediaType: MediaType.IMAGE,
      },
      {
        type: 'PROJECT',
        title: 'Rebranding animado — Buscando ilustrador/a para startup climática',
        body: 'Proyecto de identidad en movimiento para app de huella de carbono. Necesito ilustrador con estilo geométrico-organico. 4 semanas, fee fijo + créditos. Brief completo disponible.',
        tags: ['rebranding', 'colaboración', 'ilustración', 'motion'],
      },
    ],
    portfolio: [
      {
        title: 'Brand film — «Flow»',
        description: 'Pieza de 30s para fintech mexicana. 3D + 2D híbrido.',
        tags: ['brand film', '3d'],
        mediaUrl: V.joyride,
        mediaType: MediaType.VIDEO,
      },
      {
        title: 'Loop — Producto SaaS',
        description: 'Animación seamless para landing page. 8 seg, Lottie export.',
        tags: ['product', 'loop'],
        mediaUrl: 'https://images.unsplash.com/photo-1558591710-4bfb4a13824f?w=800&h=600&fit=crop',
        mediaType: MediaType.IMAGE,
      },
      {
        title: 'Tipografía cinética — «Shift»',
        description: 'Exploración tipográfica para festival de diseño CDMX.',
        tags: ['tipografía', 'motion'],
        mediaUrl: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&h=600&fit=crop',
        mediaType: MediaType.IMAGE,
      },
    ],
  },
];

async function seedCreator(
  passwordHash: string,
  creator: ShowcaseCreator | typeof DEMO_ACCOUNT,
  options: { showcase?: boolean; isVerified?: boolean; reputationScore?: number } = {},
) {
  const isShowcase = options.showcase && 'posts' in creator;
  const showcase = isShowcase ? (creator as ShowcaseCreator) : null;

  const user = await prisma.user.upsert({
    where: { email: creator.email },
    create: {
      email: creator.email,
      passwordHash,
      onboardingCompleted: true,
      profile: {
        create: {
          username: creator.username,
          displayName: creator.displayName,
          bio: creator.bio,
          location: creator.location,
          disciplines: creator.disciplines,
          interests: creator.interests,
          goals: creator.goals,
          preferredFormats: showcase?.preferredFormats ?? ['video', 'imagen'],
          skills: showcase?.skills ?? creator.disciplines,
          introVideoUrl: creator.introVideoUrl,
          avatarUrl: creator.avatarUrl,
          coverUrl: creator.coverUrl,
          isVerified: showcase?.isVerified ?? false,
          reputation: {
            create: { score: showcase?.reputationScore ?? 45 },
          },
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
            username: creator.username,
            displayName: creator.displayName,
            bio: creator.bio,
            location: creator.location,
            disciplines: creator.disciplines,
            interests: creator.interests,
            goals: creator.goals,
            preferredFormats: showcase?.preferredFormats ?? ['video', 'imagen'],
            skills: showcase?.skills ?? creator.disciplines,
            introVideoUrl: creator.introVideoUrl,
            avatarUrl: creator.avatarUrl,
            coverUrl: creator.coverUrl,
            isVerified: showcase?.isVerified ?? false,
            reputation: { create: { score: showcase?.reputationScore ?? 45 } },
          },
          update: {
            displayName: creator.displayName,
            bio: creator.bio,
            location: creator.location,
            disciplines: creator.disciplines,
            interests: creator.interests,
            goals: creator.goals,
            preferredFormats: showcase?.preferredFormats ?? ['video', 'imagen'],
            skills: showcase?.skills ?? creator.disciplines,
            introVideoUrl: creator.introVideoUrl,
            avatarUrl: creator.avatarUrl,
            coverUrl: creator.coverUrl,
            isVerified: showcase?.isVerified ?? false,
          },
        },
      },
    },
    include: { profile: { include: { reputation: true } } },
  });

  if (!user.profile) return user;

  if (showcase?.reputationScore != null) {
    await prisma.reputationScore.upsert({
      where: { profileId: user.profile.id },
      create: { profileId: user.profile.id, score: showcase.reputationScore, tier: 'ESTABLISHED' },
      update: { score: showcase.reputationScore, tier: 'ESTABLISHED' },
    });
  }

  if (!showcase) {
    const existingPosts = await prisma.post.count({ where: { authorId: user.id } });
    if (existingPosts === 0) {
      const media = await prisma.mediaAsset.create({
        data: {
          ownerId: user.id,
          type: MediaType.IMAGE,
          url: creator.coverUrl,
          status: MediaStatus.READY,
        },
      });
      await prisma.post.create({
        data: {
          authorId: user.id,
          type: 'IMAGE',
          title: `Obra destacada — ${creator.displayName}`,
          body: creator.bio,
          tags: creator.interests.slice(0, 3),
          publishedAt: new Date(),
          mediaAssetId: media.id,
        },
      });
    }
    return user;
  }

  await prisma.post.deleteMany({ where: { authorId: user.id } });
  await prisma.portfolioItem.deleteMany({ where: { profileId: user.profile.id } });

  for (const post of showcase.posts) {
    let mediaAssetId: string | undefined;
    if (post.mediaUrl && post.mediaType) {
      const media = await prisma.mediaAsset.create({
        data: {
          ownerId: user.id,
          type: post.mediaType,
          url: post.mediaUrl,
          thumbnailUrl: post.mediaType === MediaType.VIDEO ? creator.coverUrl : undefined,
          status: MediaStatus.READY,
        },
      });
      mediaAssetId = media.id;
    }
    await prisma.post.create({
      data: {
        authorId: user.id,
        type: post.type,
        title: post.title,
        body: post.body,
        tags: post.tags,
        publishedAt: new Date(),
        mediaAssetId,
      },
    });
  }

  for (let i = 0; i < showcase.portfolio.length; i++) {
    const item = showcase.portfolio[i];
    const media = await prisma.mediaAsset.create({
      data: {
        ownerId: user.id,
        type: item.mediaType,
        url: item.mediaUrl,
        thumbnailUrl: item.mediaType === MediaType.VIDEO ? creator.coverUrl : undefined,
        status: MediaStatus.READY,
      },
    });
    await prisma.portfolioItem.create({
      data: {
        profileId: user.profile.id,
        mediaAssetId: media.id,
        title: item.title,
        description: item.description,
        tags: item.tags,
        sortOrder: i,
        visibility: 'PUBLIC',
      },
    });
  }

  return user;
}

async function removeLegacyCreators() {
  const legacyEmails = [
    'luna@creaap.app',
    'marc@creaap.app',
    'sofia@creaap.app',
    'alex@creaap.app',
  ];
  for (const email of legacyEmails) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (user) {
      await prisma.user.delete({ where: { id: user.id } });
    }
  }
}

async function main() {
  const passwordHash = await bcrypt.hash('demo12345', 12);
  const adminHash = await bcrypt.hash('admin12345', 12);

  await prisma.user.upsert({
    where: { email: 'admin@creaap.app' },
    create: {
      email: 'admin@creaap.app',
      passwordHash: adminHash,
      role: 'ADMIN',
      onboardingCompleted: true,
      profile: {
        create: {
          username: 'creaap_admin',
          displayName: 'Creaap Admin',
          bio: 'Administrador de la plataforma',
          disciplines: ['Administración'],
          reputation: { create: {} },
        },
      },
    },
    update: { role: 'ADMIN' },
  });

  await removeLegacyCreators();

  await seedCreator(passwordHash, DEMO_ACCOUNT);

  for (const creator of SHOWCASE_CREATORS) {
    await seedCreator(passwordHash, creator, { showcase: true });
    console.log(`✓ Perfil completo: @${creator.username} (${creator.disciplines[0]})`);
  }

  const demoUser = await prisma.user.findUnique({ where: { email: 'demo@creaap.app' } });
  if (demoUser) {
    const existing = await prisma.post.count({
      where: { authorId: demoUser.id, type: 'PROJECT' },
    });
    if (existing === 0) {
      await prisma.post.create({
        data: {
          authorId: demoUser.id,
          type: 'PROJECT',
          title: 'Colaboración — Identidad visual para marca emergente',
          body: 'Busco ilustrador/a con estilo minimalista para proyecto de 4 semanas. Remoto.',
          tags: ['diseño', 'ilustración', 'colaboración'],
          publishedAt: new Date(),
        },
      });
    }
  }

  console.log('\nSeed completed.');
  console.log('Demo login (Supabase Auth): demo@creaap.app / demo12345');
  console.log('  → run pnpm db:sync-demo-supabase if Auth user is missing');
  console.log('Admin: admin@creaap.app / admin12345');

  try {
    const synced = await syncDemoSupabaseAuth(prisma);
    if (synced) {
      console.log(`Supabase Auth linked for demo (authId: ${synced.authId})`);
    }
  } catch (err) {
    console.warn(
      'Supabase demo sync skipped:',
      err instanceof Error ? err.message : err,
    );
  }

  console.log('\nPerfiles showcase (todos demo12345):');
  for (const c of SHOWCASE_CREATORS) {
    console.log(`  • @${c.username} — ${c.displayName} (${c.email})`);
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
