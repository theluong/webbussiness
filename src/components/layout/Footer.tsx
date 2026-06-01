import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <Link href="/" className="text-2xl font-black tracking-tighter italic">
            Premium Sports Gear<span className="text-red-600">.</span>
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
            Push your limits with high-performance gear designed for the modern athlete. Innovation in every step.
          </p>
        </div>

        <div>
          <h4 className="font-bold uppercase tracking-widest text-sm mb-6">Support</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><Link href="#" className="hover:text-white transition-colors">Order Status</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors">Shipping & Delivery</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors">Returns</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors">Payment Options</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold uppercase tracking-widest text-sm mb-6">Account</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><Link href="/login" className="hover:text-white transition-colors">Login / Register</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors">Membership</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors">Gift Cards</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors">Rewards</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold uppercase tracking-widest text-sm mb-6">Newsletter</h4>
          <p className="text-gray-400 text-sm mb-4">Stay updated on new releases and exclusive offers.</p>
          <form className="flex">
            <input
              type="email"
              placeholder="Email address"
              className="bg-zinc-900 border-none px-4 py-3 text-sm focus:ring-1 focus:ring-red-600 outline-none flex-grow"
            />
            <button className="bg-white text-black px-4 font-bold text-xs uppercase hover:bg-red-600 hover:text-white transition-colors">
              Join
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-zinc-900 flex flex-col md:row items-center justify-between space-y-4 md:space-y-0 text-[10px] uppercase tracking-widest text-gray-500 font-bold">
        <div className="flex space-x-6">
          <span>© 2024 PSG INC. ALL RIGHTS RESERVED.</span>
        </div>
        <div className="flex space-x-6">
          <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          <Link href="#" className="hover:text-white transition-colors">Cookie Settings</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
