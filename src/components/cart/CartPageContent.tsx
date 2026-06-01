'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Minus, Plus, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '@/lib/cart-context';
import { useAuth } from '@/lib/auth-context';
import { formatPrice } from '@/lib/utils';

const CartPageContent = () => {
  const { items, removeItem, updateQuantity, totalPrice, totalItems } = useCart();
  const { user } = useAuth();
  const router = useRouter();

  if (items.length === 0) {
    return (
      <div className="pt-48 pb-32 px-6 flex flex-col items-center justify-center text-center space-y-8">
        <div className="relative">
          <div className="absolute inset-0 bg-red-600 blur-3xl opacity-10 rounded-full scale-150" />
          <ShoppingBag size={80} className="relative text-gray-200" />
        </div>
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter">
            YOUR BAG IS <span className="text-red-600">EMPTY.</span>
          </h1>
          <p className="text-gray-500 max-w-md mx-auto">
            Looks like you haven&apos;t added anything to your bag yet. Start exploring our latest drops.
          </p>
        </div>
        <Link
          href="/shop"
          className="bg-black text-white px-12 py-5 font-black uppercase text-sm tracking-widest hover:bg-neutral-800 transition-colors inline-block"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  const handleCheckout = () => {
    if (!user) {
      router.push('/login');
    } else {
      router.push('/checkout');
    }
  };

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <h1 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter mb-12">
        YOUR <span className="text-red-600">BAG</span> ({totalItems})
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-8 space-y-8">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.div
                key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex gap-6 pb-8 border-b border-gray-100 group"
              >
                <div className="relative w-24 h-32 sm:w-40 sm:h-48 bg-gray-100 flex-shrink-0 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="flex-grow flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-black italic uppercase tracking-tight text-xl">
                        {item.name}
                      </h3>
                      <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mt-1">
                        {item.category}
                      </p>
                      <div className="flex gap-4 mt-2">
                        <span className="text-xs text-gray-400">Size: <span className="text-black font-bold uppercase">{item.selectedSize}</span></span>
                        <span className="text-xs text-gray-400">Color: <span className="text-black font-bold uppercase">{item.selectedColor}</span></span>
                      </div>
                    </div>
                    <span className="font-black text-lg">{formatPrice(item.price * item.quantity)}</span>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center border-2 border-gray-100">
                      <button
                        onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                        className="p-2 hover:text-red-600 transition-colors"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-10 text-center font-black text-sm">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                        className="p-2 hover:text-red-600 transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.id, item.selectedSize, item.selectedColor)}
                      className="text-gray-400 hover:text-red-600 transition-colors flex items-center gap-2 text-xs font-bold uppercase tracking-widest"
                    >
                      <Trash2 size={16} /> <span className="hidden sm:inline">Remove</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="lg:col-span-4">
          <div className="bg-gray-50 p-8 space-y-6 sticky top-32">
            <h2 className="text-2xl font-black italic uppercase tracking-tighter border-b border-gray-200 pb-4">
              Summary
            </h2>

            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500 uppercase font-bold tracking-widest">Subtotal</span>
                <span className="font-bold">{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500 uppercase font-bold tracking-widest">Shipping</span>
                <span className="text-green-600 font-bold uppercase tracking-widest">Free</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500 uppercase font-bold tracking-widest">Tax</span>
                <span className="font-bold">{formatPrice(totalPrice * 0.08)}</span>
              </div>
              <div className="pt-4 border-t border-gray-200 flex justify-between">
                <span className="text-lg font-black uppercase tracking-widest">Total</span>
                <span className="text-lg font-black">{formatPrice(totalPrice * 1.08)}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full bg-black text-white py-5 font-black uppercase tracking-[0.2em] transform active:scale-95 transition-all flex items-center justify-center gap-3 hover:bg-neutral-800 shadow-xl shadow-black/10"
            >
              Checkout <ArrowRight size={20} />
            </button>

            <div className="pt-6">
              <p className="text-[10px] text-gray-400 font-bold uppercase text-center tracking-widest">
                Secure Payment Guaranteed
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPageContent;
