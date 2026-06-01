'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ShoppingBag, Heart, Share2, Ruler, ShieldCheck, Truck, RefreshCcw } from 'lucide-react';
import { Product } from '@/types/product';
import { formatPrice } from '@/lib/utils';
import { useCart } from '@/lib/cart-context';
import { useAuth } from '@/lib/auth-context';

interface ProductDetailProps {
  product: Product;
}

type WishlistResponseItem = {
  product_id: string;
};

const ProductDetailContent = ({ product }: ProductDetailProps) => {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [addedToCart, setAddedToCart] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const { addItem } = useCart();
  const { user, isAdmin } = useAuth();

  useEffect(() => {
    if (user) {
      fetch(`/api/wishlist`)
        .then((r) => r.json())
        .then((data) => {
          if (Array.isArray(data)) {
            const found = (data as WishlistResponseItem[]).some((item) => item.product_id === product.id);
            setIsWishlisted(found);
          }
        })
        .catch(() => {});
    }
  }, [user, product.id]);

  const handleAddToCart = () => {
    addItem(product, selectedSize, selectedColor);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleWishlist = async () => {
    if (!user) {
      window.location.href = '/login';
      return;
    }

    try {
      if (isWishlisted) {
        await fetch(`/api/wishlist?product_id=${product.id}`, { method: 'DELETE' });
        setIsWishlisted(false);
      } else {
        await fetch('/api/wishlist', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ product_id: product.id }),
        });
        setIsWishlisted(true);
      }
    } catch (err) {
      console.error('Wishlist error:', err);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: product.name,
        text: product.description,
        url: window.location.href,
      });
    } else {
      await navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
        <div className="lg:col-span-7 space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="aspect-[4/5] relative bg-gray-100 overflow-hidden"
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
          </motion.div>

          <div className="grid grid-cols-2 gap-6">
            <div className="aspect-square relative bg-gray-100">
              <Image src={product.image} alt={product.name} fill className="object-cover opacity-80" />
            </div>
            <div className="aspect-square relative bg-gray-100">
              <Image src={product.image} alt={product.name} fill className="object-cover opacity-80" />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-2">
            <span className="text-red-600 text-xs font-black uppercase tracking-widest">
              {product.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter">
              {product.name}
            </h1>
            <div className="flex items-center gap-4 text-2xl font-black pt-2">
              <span>{formatPrice(product.price)}</span>
              {product.original_price && (
                <span className="text-gray-400 line-through decoration-red-600">
                  {formatPrice(product.original_price)}
                </span>
              )}
            </div>
          </div>

          <p className="text-gray-600 leading-relaxed">
            {product.description}
          </p>

          <div className="space-y-4">
            <span className="text-xs font-black uppercase tracking-widest block">Select Color</span>
            <div className="flex flex-wrap gap-3">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`px-4 py-2 text-xs font-bold uppercase border-2 transition-all ${
                    selectedColor === color ? 'border-black bg-black text-white' : 'border-gray-200 text-gray-500 hover:border-gray-300'
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs font-black uppercase tracking-widest">Select Size</span>
              <button className="flex items-center gap-1 text-[10px] font-black uppercase text-gray-400 hover:text-black transition-colors">
                <Ruler size={12} /> Size Guide
              </button>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`py-3 text-xs font-bold uppercase border-2 transition-all ${
                    selectedSize === size ? 'border-black bg-black text-white' : 'border-gray-200 text-gray-500 hover:border-gray-300'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            {!isAdmin ? (
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-black text-white py-5 font-black uppercase tracking-[0.2em] transform active:scale-95 transition-all flex items-center justify-center gap-3 hover:bg-neutral-800 shadow-xl shadow-black/10"
              >
                <ShoppingBag size={20} /> {addedToCart ? 'Added!' : 'Add to Cart'}
              </button>
            ) : (
              <div className="flex-1 bg-gray-100 text-gray-500 py-5 font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 cursor-not-allowed">
                <ShieldCheck size={20} /> Admin: View Only
              </div>
            )}
            <button
              onClick={handleWishlist}
              className={`px-6 border-2 transition-all flex items-center justify-center ${
                isWishlisted ? 'border-red-600 text-red-600' : 'border-gray-100 hover:border-red-600 hover:text-red-600'
              }`}
            >
              <Heart size={20} fill={isWishlisted ? 'currentColor' : 'none'} />
            </button>
            <button
              onClick={handleShare}
              className="px-6 border-2 border-gray-100 hover:border-black transition-all flex items-center justify-center"
            >
              <Share2 size={20} />
            </button>
          </div>

          {addedToCart && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="bg-green-50 text-green-700 p-4 text-xs font-bold uppercase tracking-widest text-center"
            >
              Added to cart! <Link href="/cart" className="underline">View Bag</Link>
            </motion.div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-gray-100">
            <div className="flex flex-col items-center text-center space-y-2">
              <Truck size={24} className="text-red-600" />
              <span className="text-[10px] font-black uppercase leading-tight">Free <br/> Shipping</span>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
              <RefreshCcw size={24} className="text-red-600" />
              <span className="text-[10px] font-black uppercase leading-tight">30-Day <br/> Returns</span>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
              <ShieldCheck size={24} className="text-red-600" />
              <span className="text-[10px] font-black uppercase leading-tight">Guaranteed <br/> Quality</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailContent;
