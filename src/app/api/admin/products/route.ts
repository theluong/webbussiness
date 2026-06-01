import { NextRequest, NextResponse } from 'next/server';
import { verifyAdmin } from '@/lib/admin';
import { validateProductPayload } from '@/lib/admin-products';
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
  const { data, error: dbError } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false });

  if (dbError) {
    return NextResponse.json({ error: dbError.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  const { isAdmin, error } = await verifyAdmin();

  if (!isAdmin) {
    return NextResponse.json(
      { error },
      { status: error === 'Unauthorized' ? 401 : 403 }
    );
  }

  try {
    const validation = validateProductPayload(await request.json());

    if (validation.error || !validation.data) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const supabase = createServiceRoleClient();
    const { data, error: dbError } = await supabase
      .from('products')
      .insert(validation.data)
      .select()
      .single();

    if (dbError) {
      return NextResponse.json({ error: dbError.message }, { status: 500 });
    }

    return NextResponse.json(data, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Invalid request body' },
      { status: 400 }
    );
  }
}
