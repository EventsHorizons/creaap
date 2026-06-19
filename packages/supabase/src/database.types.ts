/**
 * Supabase database types — mirrors Prisma public schema.
 * Regenerate with `supabase gen types typescript` when schema changes.
 */
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export interface Database {
  public: {
    Tables: {
      User: {
        Row: {
          id: string;
          email: string;
          authId: string | null;
          passwordHash: string | null;
          role: string;
          status: string;
          onboardingCompleted: boolean;
          createdAt: string;
          updatedAt: string;
        };
        Insert: Partial<Database['public']['Tables']['User']['Row']> & { email: string };
        Update: Partial<Database['public']['Tables']['User']['Row']>;
      };
      Profile: {
        Row: {
          id: string;
          userId: string;
          username: string;
          displayName: string;
          bio: string | null;
          avatarUrl: string | null;
          coverUrl: string | null;
          visibility: string;
        };
        Insert: Partial<Database['public']['Tables']['Profile']['Row']> & {
          userId: string;
          username: string;
          displayName: string;
        };
        Update: Partial<Database['public']['Tables']['Profile']['Row']>;
      };
      Notification: {
        Row: {
          id: string;
          userId: string;
          type: string;
          title: string;
          body: string | null;
          data: Json;
          readAt: string | null;
          createdAt: string;
        };
        Insert: Partial<Database['public']['Tables']['Notification']['Row']> & {
          userId: string;
          type: string;
          title: string;
        };
        Update: Partial<Database['public']['Tables']['Notification']['Row']>;
      };
      Message: {
        Row: {
          id: string;
          conversationId: string;
          senderId: string;
          body: string;
          createdAt: string;
          readAt: string | null;
        };
        Insert: Partial<Database['public']['Tables']['Message']['Row']> & {
          conversationId: string;
          senderId: string;
          body: string;
        };
        Update: Partial<Database['public']['Tables']['Message']['Row']>;
      };
      PostLike: {
        Row: { id: string; userId: string; postId: string; createdAt: string };
        Insert: { userId: string; postId: string };
        Update: Partial<Database['public']['Tables']['PostLike']['Row']>;
      };
      Match: {
        Row: {
          id: string;
          userAId: string;
          userBId: string;
          matchedAt: string;
          status: string;
        };
        Insert: Partial<Database['public']['Tables']['Match']['Row']> & {
          userAId: string;
          userBId: string;
        };
        Update: Partial<Database['public']['Tables']['Match']['Row']>;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}
