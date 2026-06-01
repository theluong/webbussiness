import { createServerSupabaseClient } from '@/lib/supabase/server';
import type { User } from '@supabase/supabase-js';

interface VerifyAdminResult {
  isAdmin: boolean;
  user: User | null;
  error: string | null;
}

/**
 * Verifies if the current user is an admin
 * Used in admin API routes for server-side role verification
 *
 * @returns Object with isAdmin flag, user object, and error message
 */
export async function verifyAdmin(): Promise<VerifyAdminResult> {
  const supabase = await createServerSupabaseClient();

  // Check if user is authenticated
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      isAdmin: false,
      user: null,
      error: 'Unauthorized',
    };
  }

  // Fetch user profile with role
  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  if (profileError || !profile) {
    return {
      isAdmin: false,
      user,
      error: 'Profile not found',
    };
  }

  // Check if user has admin role
  if (profile.role !== 'admin') {
    return {
      isAdmin: false,
      user,
      error: 'Forbidden: Admin access required',
    };
  }

  return {
    isAdmin: true,
    user,
    error: null,
  };
}
