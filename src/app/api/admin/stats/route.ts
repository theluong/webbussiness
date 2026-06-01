import { NextResponse } from 'next/server';
import { verifyAdmin } from '@/lib/admin';
import { createServiceRoleClient } from '@/lib/supabase/service-role';

export async function GET() {
  const { isAdmin, error } = await verifyAdmin();

  if (!isAdmin) {
    return NextResponse.json(
      { error },
      { status: error === 'Unauthorized' ? 401 : 403 }
    );
  }

  const supabase = createServiceRoleClient();

  // Get total users
  const { count: totalUsers } = await supabase
    .from('profiles')
    .select('*', { count: 'exact', head: true });

  // Get total products
  const { count: totalProducts } = await supabase
    .from('products')
    .select('*', { count: 'exact', head: true });

  // Get total orders
  const { count: totalOrders } = await supabase
    .from('orders')
    .select('*', { count: 'exact', head: true });

  // Get total revenue (only from delivered orders)
  const { data: orders } = await supabase
    .from('orders')
    .select('total')
    .eq('status', 'delivered');

  const totalRevenue = orders?.reduce((sum, order) => sum + Number(order.total), 0) || 0;

  // Get pending orders count
  const { count: pendingOrders } = await supabase
    .from('orders')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'pending');

  return NextResponse.json({
    totalUsers: totalUsers || 0,
    totalProducts: totalProducts || 0,
    totalOrders: totalOrders || 0,
    totalRevenue,
    pendingOrders: pendingOrders || 0,
  });
}
