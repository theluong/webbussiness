'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ShoppingBag, Eye } from 'lucide-react';
import { Product } from '@/types/product';
import { formatPrice } from '@/lib/utils';
import { useCart } from '@/lib/cart-context';
import { useAuth } from '@/lib/auth-context';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addItem } = useCart();
  const { isAdmin } = useAuth();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, product.sizes[0], product.colors[0]);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative bg-white"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">
        {product.is_new && (
          <span className="absolute top-4 left-4 z-10 bg-red-600 text-white text-[10px] font-black uppercase tracking-widest px-2 py-1">
            New Arrival
          </span>
        )}

        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/60 to-transparent flex gap-2">
          {!isAdmin && (
            <button
              onClick={handleQuickAdd}
              className="flex-1 bg-white text-black py-3 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-black hover:text-white transition-colors"
            >
              <ShoppingBag size={16} />
              Quick Add
            </button>
          )}
          <Link
            href={`/product/${product.id}`}
            className={`${isAdmin ? 'w-full' : ''} bg-red-600 text-white px-4 py-3 flex items-center justify-center hover:bg-red-700 transition-colors text-xs font-bold uppercase tracking-widest gap-2`}
          >
            <Eye size={18} /> {isAdmin ? 'View Details' : ''}
          </Link>
        </div>
      </div>

      <div className="mt-4 space-y-1 px-1">
        <Link href={`/product/${product.id}`} className="block">
          <h3 className="font-bold text-sm uppercase tracking-tight group-hover:text-red-600 transition-colors">
            {product.name}
          </h3>
          <p className="text-gray-500 text-xs">{product.category}</p>
          <div className="flex items-center gap-3 pt-1">
            <span className="font-black text-base">{formatPrice(product.price)}</span>
            {product.original_price && (
              <span className="text-gray-400 text-sm line-through decoration-red-600/50">
                {formatPrice(product.original_price)}
              </span>
            )}
          </div>
        </Link>
      </div>
    </motion.div>
  );
};

export default ProductCard;
