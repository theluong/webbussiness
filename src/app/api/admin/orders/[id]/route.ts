import { NextRequest, NextResponse } from 'next/server';
import { verifyAdmin } from '@/lib/admin';
import { createServiceRoleClient } from '@/lib/supabase/service-role';

const validStatuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'] as const;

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
  const { data: order, error: dbError } = await supabase
    .from('orders')
    .select('*, order_items(*)')
    .eq('id', id)
    .single();

  if (dbError) {
    return NextResponse.json({ error: dbError.message }, { status: 404 });
  }

  // Attach profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('email, full_name')
    .eq('id', order.user_id)
    .single();

  return NextResponse.json({ ...order, profiles: profile || null });
}

export async function PATCH(
  request: NextRequest,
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

  try {
    const { status } = await request.json();

    if (typeof status !== 'string' || !validStatuses.includes(status as typeof validStatuses[number])) {
      return NextResponse.json(
        { error: 'Invalid status. Must be one of: ' + validStatuses.join(', ') },
        { status: 400 }
      );
    }

    const supabase = createServiceRoleClient();
    const { data, error: dbError } = await supabase
      .from('orders')
      .update({
        status,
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
