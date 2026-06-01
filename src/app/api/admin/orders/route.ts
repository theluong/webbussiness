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
  const status = searchParams.get('status');
  const userId = searchParams.get('userId');

  const supabase = createServiceRoleClient();

  // Fetch orders with items
  let query = supabase
    .from('orders')
    .select('*, order_items(*)');

  if (status && status !== 'all') {
    query = query.eq('status', status);
  }

  if (userId) {
    query = query.eq('user_id', userId);
  }

  query = query.order('created_at', { ascending: false });

  const { data: orders, error: dbError } = await query;

  if (dbError) {
    return NextResponse.json({ error: dbError.message }, { status: 500 });
  }

  if (!orders || orders.length === 0) {
    return NextResponse.json([]);
  }

  // Fetch profiles separately and attach to orders
  const userIds = [...new Set(orders.map((o) => o.user_id))];
  const { data: profiles } = await supabase
    .from('profiles')
    .select('id, email, full_name')
    .in('id', userIds);

  const profileMap = new Map((profiles || []).map((p) => [p.id, p]));

  const result = orders.map((order) => ({
    ...order,
    profiles: profileMap.get(order.user_id) || null,
  }));

  return NextResponse.json(result);
}
