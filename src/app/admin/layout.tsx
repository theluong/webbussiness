'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { useAuth } from '@/lib/auth-context';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, role, loading, signOut } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!loading && (!user || role !== 'admin')) {
      router.push('/login');
    }
  }, [user, role, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-pulse text-center">
          <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-4" />
          <div className="h-4 bg-gray-200 rounded w-32 mx-auto" />
        </div>
      </div>
    );
  }

  if (!user || role !== 'admin') return null;

  const navItems = [
    {
      href: '/admin/dashboard',
      label: 'Dashboard',
      labelVi: 'Tổng quan',
      icon: LayoutDashboard
    },
    {
      href: '/admin/products',
      label: 'Products',
      labelVi: 'Sản phẩm',
      icon: Package
    },
    {
      href: '/admin/orders',
      label: 'Orders',
      labelVi: 'Đơn hàng',
      icon: ShoppingCart
    },
    {
      href: '/admin/users',
      label: 'Users',
      labelVi: 'Người dùng',
      icon: Users
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 bg-black text-white p-3 shadow-lg"
      >
        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <aside className={`
        fixed top-0 left-0 h-full w-64 bg-black text-white z-40 transition-transform duration-300
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-6 border-b border-gray-800 mt-15">
          <h1 className="text-2xl font-black italic uppercase tracking-tighter">
            ADMIN <span className="text-red-600">PANEL</span>
          </h1>
          <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest">
            Quản trị hệ thống
          </p>
        </div>

        <nav className="px-4 py-6 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`
                  flex items-center gap-3 px-4 py-3 text-sm font-bold uppercase tracking-widest
                  transition-colors
                  ${isActive
                    ? 'bg-red-600 text-white'
                    : 'text-gray-400 hover:bg-gray-900 hover:text-white'
                  }
                `}
              >
                <Icon size={18} />
                <span>{item.labelVi}</span>
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-800">
          <div className="text-xs text-gray-400 mb-3">
            <p className="font-bold truncate">{user.email}</p>
            <p className="uppercase tracking-widest">Admin</p>
          </div>
          <button
            onClick={signOut}
            className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-red-600 hover:text-red-500 transition-colors"
          >
            <LogOut size={14} /> Đăng xuất
          </button>
        </div>
      </aside>

      <main className="lg:ml-64 min-h-screen mt-10">
        <div className="p-6 lg:p-12 pt-5">
          {children}
        </div>
      </main>

      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/50 z-30"
        />
      )}
    </div>
  );
}
