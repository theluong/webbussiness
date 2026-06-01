'use client';

import { CartProvider } from '@/lib/cart-context';
import { AuthProvider } from '@/lib/auth-context';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { usePathname } from 'next/navigation';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/login';

  return (
    <AuthProvider>
      <CartProvider>
        <div className="flex flex-col min-h-screen">
          {!isLoginPage && <Navbar />}
          <main className="flex-grow">
            {children}
          </main>
          {!isLoginPage && <Footer />}
        </div>
      </CartProvider>
    </AuthProvider>
  );
}
