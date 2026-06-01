import { NextRequest, NextResponse } from 'next/server';
import { verifyAdmin } from '@/lib/admin';
import { createServiceRoleClient } from '@/lib/supabase/service-role';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const { isAdmin, error } = await verifyAdmin();

  if (!isAdmin) {
    return NextResponse.json(
      { error },
      { status: error === 'Unauthorized' ? 401 : 403 }
    );
  }

  const supabase = createServiceRoleClient();

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', id)
    .single();

  if (profileError) {
    return NextResponse.json({ error: profileError.message }, { status: 404 });
  }

  const { data: orders, error: ordersError } = await supabase
    .from('orders')
    .select('*, order_items(*)')
    .eq('user_id', id)
    .order('created_at', { ascending: false });

  if (ordersError) {
    return NextResponse.json({ error: ordersError.message }, { status: 500 });
  }

  return NextResponse.json({ ...profile, orders });
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const { isAdmin, user, error } = await verifyAdmin();

  if (!isAdmin) {
    return NextResponse.json(
      { error },
      { status: error === 'Unauthorized' ? 401 : 403 }
    );
  }

  try {
    const { role } = await request.json();

    if (role !== 'user' && role !== 'admin') {
      return NextResponse.json(
        { error: 'Invalid role. Must be "user" or "admin"' },
        { status: 400 }
      );
    }

    if (role === 'user' && user?.id === id) {
      return NextResponse.json(
        { error: 'Admins cannot remove their own admin access' },
        { status: 400 }
      );
    }

    const supabase = createServiceRoleClient();

    if (role === 'user') {
      const { data: targetProfile, error: targetError } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', id)
        .single();

      if (targetError) {
        return NextResponse.json({ error: targetError.message }, { status: 404 });
      }

      if (targetProfile.role === 'admin') {
        const { count, error: countError } = await supabase
          .from('profiles')
          .select('id', { count: 'exact', head: true })
          .eq('role', 'admin');

        if (countError) {
          return NextResponse.json({ error: countError.message }, { status: 500 });
        }

        if ((count ?? 0) <= 1) {
          return NextResponse.json(
            { error: 'Cannot remove the last admin user' },
            { status: 400 }
          );
        }
      }
    }

    const { data, error: dbError } = await supabase
      .from('profiles')
      .update({
        role,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();

    if (dbError) {
      return NextResponse.json({ error: dbError.message }, { status: 500 });
    }

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { error: 'Invalid request body' },
      { status: 400 }
    );
  }
}
