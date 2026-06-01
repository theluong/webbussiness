'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import ProductCard from '@/components/ui/ProductCard';
import { SlidersHorizontal, ChevronDown, X } from 'lucide-react';
import type { Product } from '@/types/product';

const ShopContent = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('newest');
  const activeCategory = searchParams.get('category') || 'all';

  const categories = [
    { name: 'All', slug: 'all' },
    { name: 'Training', slug: 'training' },
    { name: 'Running', slug: 'running' },
    { name: 'Golf', slug: 'golf' },
    { name: 'Lifestyle', slug: 'lifestyle' },
    { name: 'Men', slug: 'men' },
    { name: 'Women', slug: 'women' },
    { name: 'Kids', slug: 'kids' },
    { name: 'Sale', slug: 'sale' },
  ];

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      const category = searchParams.get('category') || 'all';
      const search = searchParams.get('search') || '';
      const params = new URLSearchParams();
      if (category !== 'all') params.set('category', category);
      if (sortBy) params.set('sort', sortBy);
      if (search) params.set('search', search);

      try {
        const res = await fetch(`/api/products?${params}`);
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error('Failed to fetch products:', err);
      } finally {
        setLoading(false);
      }
    }

    void fetchProducts();
  }, [searchParams, sortBy]);

  const handleCategoryChange = (slug: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (slug !== 'all') {
      params.set('category', slug);
    } else {
      params.delete('category');
    }
    params.delete('search');
    router.push(`/shop?${params.toString()}`);
  };

  const searchQuery = searchParams.get('search') || '';

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <div className="mb-12">
        <h1 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter mb-4">
          {searchQuery ? (
            <>SEARCH: <span className="text-red-600">&ldquo;{searchQuery}&rdquo;</span></>
          ) : (
            <>SHOP ALL <span className="text-red-600">GEAR</span></>
          )}
        </h1>

        {searchQuery && (
          <button
            onClick={() => router.push('/shop')}
            className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gray-400 hover:text-red-600 transition-colors mb-6"
          >
            <X size={14} /> Clear Search
          </button>
        )}

        <div className="flex flex-wrap items-center justify-between gap-6 border-y border-gray-100 py-6">
          <div className="flex items-center gap-4 overflow-x-auto pb-2 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => handleCategoryChange(cat.slug)}
                className={`whitespace-nowrap px-4 py-2 text-xs font-black uppercase tracking-widest transition-all ${
                  activeCategory === cat.slug
                    ? 'bg-black text-white'
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <div className="relative group">
              <button className="flex items-center gap-2 text-xs font-black uppercase tracking-widest hover:text-red-600 transition-colors">
                Sort By <ChevronDown size={14} />
              </button>
              <div className="absolute right-0 top-full mt-2 bg-white shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all min-w-[180px] z-10">
                {[
                  { label: 'Newest', value: 'newest' },
                  { label: 'Price: Low to High', value: 'price-asc' },
                  { label: 'Price: High to Low', value: 'price-desc' },
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setSortBy(option.value)}
                    className={`block w-full text-left px-4 py-3 text-xs font-bold uppercase tracking-widest hover:bg-gray-50 ${
                      sortBy === option.value ? 'text-red-600 bg-gray-50' : ''
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="aspect-[4/5] bg-gray-100 mb-4" />
              <div className="h-4 bg-gray-100 rounded w-3/4 mb-2" />
              <div className="h-3 bg-gray-100 rounded w-1/2 mb-2" />
              <div className="h-4 bg-gray-100 rounded w-1/4" />
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-24">
          <h2 className="text-3xl font-black italic uppercase tracking-tighter mb-4">
            NO PRODUCTS <span className="text-red-600">FOUND.</span>
          </h2>
          <p className="text-gray-500 mb-8">Try a different category or search term.</p>
          <button
            onClick={() => router.push('/shop')}
            className="bg-black text-white px-12 py-5 font-black uppercase text-sm tracking-widest hover:bg-neutral-800 transition-colors"
          >
            View All Products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ShopContent;
