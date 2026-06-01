'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Search, User, Menu, X, LogOut, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/lib/cart-context';
import { useAuth } from '@/lib/auth-context';
import { cn } from '@/lib/utils';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const pathname = usePathname();
  const { totalItems } = useCart();
  const { user, signOut, isAdmin } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Men', href: '/shop?category=men' },
    { name: 'Women', href: '/shop?category=women' },
    { name: 'Kids', href: '/shop?category=kids' },
    { name: 'Sale', href: '/shop?category=sale' },
  ];

  const isHomePage = pathname === '/';

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 flex items-center justify-between',
        isScrolled || isMenuOpen || !isHomePage ? 'bg-white text-black shadow-md' : 'bg-transparent text-white'
      )}
    >
      <Link href="/" className="text-2xl font-black tracking-tighter italic">
        Premium Sports Gear<span className="text-red-600">.</span>
      </Link>

      <div className="hidden md:flex items-center space-x-8 font-bold uppercase text-sm tracking-widest">
        {navLinks.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            className="hover:text-red-600 transition-colors"
          >
            {link.name}
          </Link>
        ))}
      </div>

      <div className="flex items-center space-x-6">
        <button
          onClick={() => setIsSearchOpen(!isSearchOpen)}
          className="hover:scale-110 transition-transform hidden sm:block"
        >
          <Search size={24} />
        </button>
        {user ? (
          <div className="relative group">
            <Link href="/account" className="hover:scale-110 transition-transform block">
              <User size={24} />
            </Link>
            <div className="absolute right-0 top-full mt-2 bg-white shadow-xl border border-gray-100 rounded-sm opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all min-w-[200px]">
              <div className="p-4 border-b border-gray-50">
                <p className="text-xs font-bold truncate">{user.email}</p>
              </div>
              <Link href="/account" className="block px-4 py-3 text-xs font-bold uppercase tracking-widest hover:bg-gray-50">
                My Account
              </Link>
              <Link href="/account?tab=orders" className="block px-4 py-3 text-xs font-bold uppercase tracking-widest hover:bg-gray-50">
                Orders
              </Link>
              {isAdmin && (
                <Link href="/admin/dashboard" className="flex items-center gap-2 px-4 py-3 text-xs font-bold uppercase tracking-widest hover:bg-gray-50 text-red-600">
                  <Shield size={14} /> Admin Panel
                </Link>
              )}
              <button
                onClick={signOut}
                className="w-full text-left px-4 py-3 text-xs font-bold uppercase tracking-widest hover:bg-gray-50 flex items-center gap-2 text-red-600"
              >
                <LogOut size={14} /> Sign Out
              </button>
            </div>
          </div>
        ) : (
          <Link href="/login" className="hover:scale-110 transition-transform">
            <User size={24} />
          </Link>
        )}
        <Link href="/cart" className="relative hover:scale-110 transition-transform">
          <ShoppingBag size={24} />
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </Link>
        <button
          className="md:hidden hover:scale-110 transition-transform"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Search Bar */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 bg-white border-t border-gray-100 p-4 shadow-xl"
          >
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (searchQuery.trim()) {
                  window.location.href = `/shop?search=${encodeURIComponent(searchQuery.trim())}`;
                }
              }}
              className="max-w-3xl mx-auto flex gap-2"
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="flex-1 border-2 border-gray-200 px-4 py-3 text-sm font-bold outline-none focus:border-black transition-colors"
                autoFocus
              />
              <button
                type="submit"
                className="bg-black text-white px-8 py-3 text-xs font-black uppercase tracking-widest hover:bg-neutral-800 transition-colors"
              >
                Search
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-t border-gray-100 flex flex-col p-6 space-y-4 md:hidden shadow-xl"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-2xl font-black italic uppercase tracking-tighter border-b border-gray-50 pb-2 flex justify-between items-center group"
              >
                {link.name}
                <span className="opacity-0 group-hover:opacity-100 transition-opacity text-red-600">→</span>
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
