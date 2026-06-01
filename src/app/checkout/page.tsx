'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, CreditCard, Truck, ShieldCheck } from 'lucide-react';
import { useCart } from '@/lib/cart-context';
import { useAuth } from '@/lib/auth-context';
import { formatPrice } from '@/lib/utils';
import Link from 'next/link';

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const { user, isAdmin } = useAuth();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [processing, setProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: 'US',
  });

  const tax = totalPrice * 0.08;
  const total = totalPrice + tax;

  if (!user) {
    return (
      <div className="pt-48 pb-32 px-6 flex flex-col items-center justify-center text-center space-y-8">
        <h1 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter">
          SIGN IN TO <span className="text-red-600">CHECKOUT.</span>
        </h1>
        <p className="text-gray-500 max-w-md">Please sign in to complete your purchase.</p>
        <Link
          href="/login"
          className="bg-black text-white px-12 py-5 font-black uppercase text-sm tracking-widest hover:bg-neutral-800 transition-colors inline-block"
        >
          Sign In
        </Link>
      </div>
    );
  }

  if (isAdmin) {
    return (
      <div className="pt-48 pb-32 px-6 flex flex-col items-center justify-center text-center space-y-8">
        <h1 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter">
          ADMINS <span className="text-red-600">CANNOT PURCHASE.</span>
        </h1>
        <p className="text-gray-500 max-w-md">Admin accounts are for store management only. Please use a customer account to make purchases.</p>
        <Link
          href="/admin/dashboard"
          className="bg-black text-white px-12 py-5 font-black uppercase text-sm tracking-widest hover:bg-neutral-800 transition-colors inline-block"
        >
          Go to Admin
        </Link>
      </div>
    );
  }

  if (items.length === 0 && !orderComplete) {
    return (
      <div className="pt-48 pb-32 px-6 flex flex-col items-center justify-center text-center space-y-8">
        <h1 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter">
          YOUR BAG IS <span className="text-red-600">EMPTY.</span>
        </h1>
        <p className="text-gray-500 max-w-md">Add some items to your bag before checking out.</p>
        <Link
          href="/shop"
          className="bg-black text-white px-12 py-5 font-black uppercase text-sm tracking-widest hover:bg-neutral-800 transition-colors"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  if (orderComplete) {
    return (
      <div className="pt-48 pb-32 px-6 flex flex-col items-center justify-center text-center space-y-8">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center"
        >
          <ShieldCheck size={48} className="text-green-600" />
        </motion.div>
        <h1 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter">
          ORDER <span className="text-red-600">CONFIRMED!</span>
        </h1>
        <p className="text-gray-500 max-w-md">
          Thank you for your purchase! Your order #{orderId?.slice(0, 8)} has been confirmed.
        </p>
        <div className="flex gap-4">
          <Link
            href="/account?tab=orders"
            className="bg-black text-white px-12 py-5 font-black uppercase text-sm tracking-widest hover:bg-neutral-800 transition-colors"
          >
            View Orders
          </Link>
          <Link
            href="/shop"
            className="border-2 border-black text-black px-12 py-5 font-black uppercase text-sm tracking-widest hover:bg-black hover:text-white transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmit = async () => {
    setProcessing(true);

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items,
          shipping_address: form,
          subtotal: totalPrice,
          tax,
          total,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setOrderId(data.id);
        setOrderComplete(true);
        clearCart();
      } else {
        alert(data.error || 'Something went wrong');
      }
    } catch (err) {
      alert('Failed to place order. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <Link
        href="/cart"
        className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gray-400 hover:text-black transition-colors mb-8"
      >
        <ArrowLeft size={16} /> Back to Cart
      </Link>

      <h1 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter mb-12">
        CHECK<span className="text-red-600">OUT</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-7 space-y-8">
          {/* Progress Steps */}
          <div className="flex items-center gap-4 mb-8">
            {['Shipping', 'Review', 'Payment'].map((label, i) => (
              <div key={label} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black ${
                  step >= i + 1 ? 'bg-black text-white' : 'bg-gray-100 text-gray-400'
                }`}>
                  {i + 1}
                </div>
                <span className={`text-xs font-bold uppercase tracking-widest hidden sm:block ${
                  step >= i + 1 ? 'text-black' : 'text-gray-400'
                }`}>
                  {label}
                </span>
                {i < 2 && <div className="w-8 h-px bg-gray-200 hidden sm:block" />}
              </div>
            ))}
          </div>

          {step === 1 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <h2 className="text-2xl font-black italic uppercase tracking-tighter">Shipping Address</h2>
              <div className="grid grid-cols-2 gap-4">
                <input
                  placeholder="First Name"
                  value={form.firstName}
                  onChange={(e) => updateField('firstName', e.target.value)}
                  className="col-span-2 sm:col-span-1 bg-gray-50 border-2 border-transparent focus:border-black outline-none p-4 text-sm font-bold"
                />
                <input
                  placeholder="Last Name"
                  value={form.lastName}
                  onChange={(e) => updateField('lastName', e.target.value)}
                  className="col-span-2 sm:col-span-1 bg-gray-50 border-2 border-transparent focus:border-black outline-none p-4 text-sm font-bold"
                />
                <input
                  placeholder="Email"
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  className="col-span-2 bg-gray-50 border-2 border-transparent focus:border-black outline-none p-4 text-sm font-bold"
                />
                <input
                  placeholder="Phone"
                  value={form.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  className="col-span-2 bg-gray-50 border-2 border-transparent focus:border-black outline-none p-4 text-sm font-bold"
                />
                <input
                  placeholder="Address"
                  value={form.address}
                  onChange={(e) => updateField('address', e.target.value)}
                  className="col-span-2 bg-gray-50 border-2 border-transparent focus:border-black outline-none p-4 text-sm font-bold"
                />
                <input
                  placeholder="City"
                  value={form.city}
                  onChange={(e) => updateField('city', e.target.value)}
                  className="col-span-2 sm:col-span-1 bg-gray-50 border-2 border-transparent focus:border-black outline-none p-4 text-sm font-bold"
                />
                <input
                  placeholder="State"
                  value={form.state}
                  onChange={(e) => updateField('state', e.target.value)}
                  className="col-span-2 sm:col-span-1 bg-gray-50 border-2 border-transparent focus:border-black outline-none p-4 text-sm font-bold"
                />
                <input
                  placeholder="ZIP Code"
                  value={form.zip}
                  onChange={(e) => updateField('zip', e.target.value)}
                  className="col-span-2 sm:col-span-1 bg-gray-50 border-2 border-transparent focus:border-black outline-none p-4 text-sm font-bold"
                />
              </div>
              <button
                onClick={() => setStep(2)}
                className="bg-black text-white px-12 py-5 font-black uppercase text-sm tracking-widest hover:bg-neutral-800 transition-colors"
              >
                Continue to Review
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <h2 className="text-2xl font-black italic uppercase tracking-tighter">Review Order</h2>
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="flex gap-4 pb-4 border-b border-gray-100">
                    <div className="w-16 h-20 bg-gray-100 relative flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow">
                      <h3 className="font-bold text-sm uppercase">{item.name}</h3>
                      <p className="text-xs text-gray-400">
                        {item.selectedSize} / {item.selectedColor} / Qty: {item.quantity}
                      </p>
                      <p className="font-black text-sm mt-1">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex gap-4">
                <button
                  onClick={() => setStep(1)}
                  className="border-2 border-black px-12 py-5 font-black uppercase text-sm tracking-widest hover:bg-black hover:text-white transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="bg-black text-white px-12 py-5 font-black uppercase text-sm tracking-widest hover:bg-neutral-800 transition-colors"
                >
                  Continue to Payment
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <h2 className="text-2xl font-black italic uppercase tracking-tighter">Payment</h2>
              <div className="bg-gray-50 p-6 space-y-4">
                <div className="flex items-center gap-4">
                  <CreditCard size={24} className="text-gray-400" />
                  <span className="text-sm font-bold">Credit / Debit Card</span>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  <input
                    placeholder="Card Number"
                    className="bg-white border-2 border-transparent focus:border-black outline-none p-4 text-sm font-bold"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      placeholder="MM/YY"
                      className="bg-white border-2 border-transparent focus:border-black outline-none p-4 text-sm font-bold"
                    />
                    <input
                      placeholder="CVC"
                      className="bg-white border-2 border-transparent focus:border-black outline-none p-4 text-sm font-bold"
                    />
                  </div>
                </div>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={() => setStep(2)}
                  className="border-2 border-black px-12 py-5 font-black uppercase text-sm tracking-widest hover:bg-black hover:text-white transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={processing}
                  className="bg-black text-white px-12 py-5 font-black uppercase text-sm tracking-widest hover:bg-neutral-800 transition-colors disabled:opacity-50 flex items-center gap-3"
                >
                  {processing ? (
                    <>Processing...</>
                  ) : (
                    <>Pay {formatPrice(total)}</>
                  )}
                </button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-5">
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
                <span className="text-green-600 font-bold uppercase">Free</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500 uppercase font-bold tracking-widest">Tax (8%)</span>
                <span className="font-bold">{formatPrice(tax)}</span>
              </div>
              <div className="pt-4 border-t border-gray-200 flex justify-between">
                <span className="text-lg font-black uppercase tracking-widest">Total</span>
                <span className="text-lg font-black">{formatPrice(total)}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-gray-400 font-bold uppercase tracking-widest justify-center pt-4">
              <ShieldCheck size={14} /> Secure Payment Guaranteed
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
