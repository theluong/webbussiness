import { NextRequest, NextResponse } from 'next/server';
import { verifyAdmin } from '@/lib/admin';
import { createServiceRoleClient } from '@/lib/supabase/service-role';

export async function GET(request: NextRequest) {
  const { isAdmin, error } = await verifyAdmin();

  if (!isAdmin) {
    return NextResponse.json(
      { error },
      { status: error === 'Unauthorized' ? 401 : 403 }
    );
  }

  const { searchParams } = new URL(request.url);
  const search = searchParams.get('search');

  const supabase = createServiceRoleClient();
  let query = supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: false });

  if (search) {
    query = query.or(`email.ilike.%${search}%,full_name.ilike.%${search}%`);
  }

  const { data, error: dbError } = await query;

  if (dbError) {
    return NextResponse.json({ error: dbError.message }, { status: 500 });
  }

  return NextResponse.json(data);
}
