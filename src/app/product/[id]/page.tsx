import { notFound } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import ProductDetailContent from '@/components/shop/ProductDetailContent';
import FeaturedProducts from '@/components/home/FeaturedProducts';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const supabase = await createServerSupabaseClient();
  const { id } = await params;
  const { data: product } = await supabase.from('products').select('name, description').eq('id', id).single();

  if (!product) return { title: 'Product Not Found' };

  return {
    title: `${product.name} | PSG`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const supabase = await createServerSupabaseClient();
  const { id } = await params;
  const { data: product } = await supabase.from('products').select('*').eq('id', id).single();

  if (!product) {
    notFound();
  }

  return (
    <div className="flex flex-col">
      <ProductDetailContent product={product} />
      <div className="border-t border-gray-100">
        <div className="pt-24 px-6 max-w-7xl mx-auto">
          <h2 className="text-3xl font-black italic uppercase tracking-tighter mb-12">YOU MIGHT ALSO LIKE</h2>
        </div>
        <FeaturedProducts />
      </div>
    </div>
  );
}
