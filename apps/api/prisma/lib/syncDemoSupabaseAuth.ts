import { createClient, type SupabaseClient } from '@supabase/supabase-js';

import { PrismaClient } from '@prisma/client';



export const DEMO_SUPABASE_AUTH = {

  email: 'demo@creaap.app',

  password: 'demo12345',

  displayName: 'Demo Creator',

  username: 'demo_creator',

} as const;



export type SupabaseAuthUserSpec = {

  email: string;

  password: string;

  displayName: string;

  username: string;

};



export type SyncSupabaseAuthResult = {

  authId: string;

  prismaUserId: string;

  created: boolean;

};



function createAdminClient(url: string, serviceRoleKey: string): SupabaseClient {

  return createClient(url, serviceRoleKey, {

    auth: { autoRefreshToken: false, persistSession: false },

  });

}



async function findAuthUserByEmail(supabase: SupabaseClient, email: string) {

  let page = 1;

  const normalized = email.trim().toLowerCase();



  while (page <= 10) {

    const { data, error } = await supabase.auth.admin.listUsers({ page, perPage: 200 });

    if (error) throw error;



    const match = data.users.find((u) => u.email?.trim().toLowerCase() === normalized);

    if (match) return match;



    if (data.users.length < 200) break;

    page += 1;

  }



  return null;

}



function isDuplicateEmailError(error: { message?: string; status?: number; code?: string }) {

  const msg = (error.message ?? '').toLowerCase();

  return (

    error.status === 422 ||

    error.code === 'email_exists' ||

    msg.includes('already registered') ||

    msg.includes('already exists')

  );

}



/** Creates or updates a user in Supabase Auth and links User.authId in Prisma. */

export async function syncSupabaseAuthUser(

  prisma: PrismaClient,

  spec: SupabaseAuthUserSpec,

  options: { supabaseOnly?: boolean } = { supabaseOnly: true },

  env: {

    SUPABASE_URL?: string;

    SUPABASE_SERVICE_ROLE_KEY?: string;

  } = process.env as Record<string, string | undefined>,

): Promise<SyncSupabaseAuthResult | null> {

  const url = env.SUPABASE_URL?.trim();

  const serviceKey = env.SUPABASE_SERVICE_ROLE_KEY?.trim();



  if (!url || !serviceKey) {

    console.log('Supabase sync skipped (SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY missing).');

    return null;

  }



  const prismaUser = await prisma.user.findUnique({

    where: { email: spec.email.trim().toLowerCase() },

    select: { id: true, authId: true },

  });



  if (!prismaUser) {

    throw new Error(`Prisma user ${spec.email} not found — create the user in DB first.`);

  }



  const supabase = createAdminClient(url, serviceKey);

  let authId = prismaUser.authId ?? undefined;

  let created = false;



  if (!authId) {

    const { data, error } = await supabase.auth.admin.createUser({

      email: spec.email.trim().toLowerCase(),

      password: spec.password,

      email_confirm: true,

      user_metadata: {

        displayName: spec.displayName,

        username: spec.username.toLowerCase(),

      },

    });



    if (error && isDuplicateEmailError(error)) {

      const existing = await findAuthUserByEmail(supabase, spec.email);

      if (!existing) throw error;

      authId = existing.id;

    } else if (error) {

      throw error;

    } else {

      authId = data.user.id;

      created = true;

    }

  }



  if (!authId) {

    throw new Error(`Could not resolve Supabase auth user id for ${spec.email}.`);

  }



  await supabase.auth.admin.updateUserById(authId, {

    password: spec.password,

    email_confirm: true,

    user_metadata: {

      displayName: spec.displayName,

      username: spec.username.toLowerCase(),

    },

  });



  if (prismaUser.authId !== authId) {

    await prisma.user.update({

      where: { id: prismaUser.id },

      data: { authId },

    });

  }



  if (options.supabaseOnly) {

    await prisma.user.update({

      where: { id: prismaUser.id },

      data: { passwordHash: null },

    });

  }



  return { authId, prismaUserId: prismaUser.id, created };

}



/** Creates or updates demo user in Supabase Auth and links User.authId in Prisma. */

export async function syncDemoSupabaseAuth(

  prisma: PrismaClient,

  env: {

    SUPABASE_URL?: string;

    SUPABASE_SERVICE_ROLE_KEY?: string;

  } = process.env as Record<string, string | undefined>,

): Promise<SyncSupabaseAuthResult | null> {

  return syncSupabaseAuthUser(prisma, DEMO_SUPABASE_AUTH, { supabaseOnly: true }, env);

}

