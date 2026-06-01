import { NextRequest, NextResponse } from 'next/server';
import { verifyAdmin } from '@/lib/admin';
import { validateProductPayload } from '@/lib/admin-products';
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
  const { data, error: dbError } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single();

  if (dbError) {
    return NextResponse.json({ error: dbError.message }, { status: 404 });
  }

  return NextResponse.json(data);
}

export async function PUT(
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
    const validation = validateProductPayload(await request.json());

    if (validation.error || !validation.data) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const supabase = createServiceRoleClient();
    const { data, error: dbError } = await supabase
      .from('products')
      .update(validation.data)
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

export async function DELETE(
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
  const { error: dbError } = await supabase
    .from('products')
    .delete()
    .eq('id', id);

  if (dbError) {
    return NextResponse.json({ error: dbError.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
