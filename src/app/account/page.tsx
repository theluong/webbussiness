'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { User, Package, LogOut, ArrowLeft } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { formatPrice } from '@/lib/utils';

interface Order {
  id: string;
  status: string;
  total: number;
  created_at: string;
  order_items: {
    id: string;
    product_name: string;
    product_image: string;
    price: number;
    quantity: number;
    selected_size: string;
    selected_color: string;
  }[];
}

export default function AccountPage() {
  const { user, loading: authLoading, signOut } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeTab = searchParams.get('tab') || 'profile';
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user) {
      fetch('/api/orders')
        .then((r) => r.json())
        .then((data) => setOrders(Array.isArray(data) ? data : []))
        .catch(() => setOrders([]))
        .finally(() => setOrdersLoading(false));
    }
  }, [user]);

  if (authLoading) {
    return (
      <div className="pt-48 pb-32 px-6 flex items-center justify-center">
        <div className="animate-pulse text-center">
          <div className="w-12 h-12 bg-gray-100 rounded-full mx-auto mb-4" />
          <div className="h-4 bg-gray-100 rounded w-32 mx-auto" />
        </div>
      </div>
    );
  }

  if (!user) return null;

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'orders', label: 'Orders', icon: Package },
  ];

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gray-400 hover:text-black transition-colors mb-8"
      >
        <ArrowLeft size={16} /> Back to Store
      </Link>

      <h1 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter mb-12">
        MY <span className="text-red-600">ACCOUNT</span>
      </h1>

      <div className="flex gap-2 mb-12">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => router.push(`/account?tab=${tab.id}`)}
              className={`flex items-center gap-2 px-6 py-4 text-xs font-black uppercase tracking-widest transition-all ${
                activeTab === tab.id
                  ? 'bg-black text-white'
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              <Icon size={16} /> {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === 'profile' && (
        <div className="max-w-lg space-y-6">
          <div className="bg-gray-50 p-8 space-y-4">
            <h2 className="text-xl font-black italic uppercase tracking-tighter">Profile Details</h2>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500 block mb-1">Email</label>
                <p className="font-bold">{user.email}</p>
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500 block mb-1">User ID</label>
                <p className="font-mono text-xs text-gray-400">{user.id}</p>
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500 block mb-1">Joined</label>
                <p className="font-bold">{new Date(user.created_at!).toLocaleDateString()}</p>
              </div>
            </div>
            <button
              onClick={signOut}
              className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-red-600 hover:text-red-700 transition-colors pt-4"
            >
              <LogOut size={14} /> Sign Out
            </button>
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="space-y-6">
          {ordersLoading ? (
            <div className="animate-pulse space-y-4">
              {Array.from({ length: 2 }).map((_, i) => (
                <div key={i} className="bg-gray-50 p-8">
                  <div className="h-4 bg-gray-100 rounded w-48 mb-4" />
                  <div className="h-4 bg-gray-100 rounded w-32" />
                </div>
              ))}
            </div>
          ) : orders.length === 0 ? (
            <div className="bg-gray-50 p-12 text-center">
              <Package size={48} className="mx-auto text-gray-300 mb-4" />
              <h3 className="text-xl font-black italic uppercase tracking-tighter mb-2">
                NO ORDERS <span className="text-red-600">YET.</span>
              </h3>
              <p className="text-gray-500 mb-6">Start shopping to see your orders here.</p>
              <Link
                href="/shop"
                className="bg-black text-white px-8 py-4 font-black uppercase text-sm tracking-widest hover:bg-neutral-800 transition-colors inline-block"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            orders.map((order) => (
              <div key={order.id} className="bg-gray-50 p-8 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">
                      Order #{order.id.slice(0, 8)}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {new Date(order.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <span className={`text-xs font-black uppercase tracking-widest ${
                    order.status === 'confirmed' ? 'text-green-600' : 'text-gray-400'
                  }`}>
                    {order.status}
                  </span>
                </div>
                <div className="space-y-2">
                  {order.order_items?.map((item) => (
                    <div key={item.id} className="flex items-center gap-4 text-sm">
                      <div className="w-12 h-14 bg-gray-200 relative flex-shrink-0">
                        <img src={item.product_image} alt={item.product_name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-bold text-xs uppercase">{item.product_name}</p>
                        <p className="text-gray-400 text-xs">
                          {item.selected_size} / {item.selected_color} / Qty: {item.quantity}
                        </p>
                      </div>
                      <span className="ml-auto font-black text-xs">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-4 border-t border-gray-200 flex justify-between">
                  <span className="font-black uppercase tracking-widest text-sm">Total</span>
                  <span className="font-black">{formatPrice(order.total)}</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
