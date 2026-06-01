'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';

const LoginPageContent = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { signIn, signUp } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    if (!isLogin && password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (!isLogin && password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    if (isLogin) {
      const result = await signIn(email, password);
      setLoading(false);

      if (result.error) {
        setError(result.error);
      } else {
        // Redirect based on role
        if (result.role === 'admin') {
          router.push('/admin/dashboard');
        } else {
          router.push('/');
        }
      }
    } else {
      const errMsg = await signUp(email, password);
      setLoading(false);

      if (errMsg) {
        setError(errMsg);
      } else {
        setError('Account created! Please check your email to confirm.');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-stretch">
      <div className="hidden lg:block w-1/2 relative overflow-hidden bg-black">
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-black via-black/20 to-transparent" />
        <div
          className="w-full h-full bg-cover bg-center opacity-50 grayscale"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2000&auto=format&fit=crop')" }}
        />
        <div className="absolute inset-0 z-20 flex flex-col justify-end p-12">
          <h2 className="text-6xl font-black italic text-white uppercase tracking-tighter leading-none mb-6">
            UNLOCK YOUR <br />
            <span className="text-red-600">POTENTIAL.</span>
          </h2>
          <p className="text-gray-400 max-w-sm font-medium">
            Join the community and get exclusive access to limited drops and athlete insights.
          </p>
        </div>
      </div>

      <div className="w-full lg:w-1/2 bg-white flex items-center justify-center p-8 sm:p-12 md:p-24">
        <div className="w-full max-w-md space-y-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gray-400 hover:text-black transition-colors"
          >
            <ArrowLeft size={16} /> Back to Store
          </Link>

          <div className="space-y-2">
            <h1 className="text-4xl font-black italic uppercase tracking-tighter">
              {isLogin ? 'WELCOME BACK' : 'CREATE ACCOUNT'}
            </h1>
            <p className="text-gray-500 text-sm">
              {isLogin
                ? 'Sign in to access your profile and orders.'
                : 'Join us today and be the first to know.'
              }
            </p>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-4 text-xs font-bold uppercase tracking-widest ${
                error.includes('created') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'
              }`}
            >
              {error}
            </motion.div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="w-full bg-gray-50 border-2 border-transparent focus:border-black focus:bg-white outline-none py-4 pl-12 pr-4 text-sm font-bold transition-all"
                  required
                />
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full bg-gray-50 border-2 border-transparent focus:border-black focus:bg-white outline-none py-4 pl-12 pr-12 text-sm font-bold transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {!isLogin && (
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm Password"
                    className="w-full bg-gray-50 border-2 border-transparent focus:border-black focus:bg-white outline-none py-4 pl-12 pr-4 text-sm font-bold transition-all"
                    required
                  />
                </div>
              )}
            </div>

            {isLogin && (
              <div className="flex justify-end">
                <button type="button" className="text-xs font-black uppercase tracking-widest text-gray-400 hover:text-red-600 transition-colors">
                  Forgot Password?
                </button>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white py-5 font-black uppercase tracking-[0.2em] transform active:scale-95 transition-all hover:bg-neutral-800 shadow-xl shadow-black/10 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Please wait...' : (isLogin ? 'Sign In' : 'Create Account')}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
            <button
              onClick={() => { setIsLogin(!isLogin); setError(null); }}
              className="text-black font-black uppercase tracking-widest decoration-red-600 underline underline-offset-4 hover:text-red-600 transition-colors"
            >
              {isLogin ? 'Join Us' : 'Login'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPageContent;
