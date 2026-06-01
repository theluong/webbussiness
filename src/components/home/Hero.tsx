'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-black">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-60 grayscale"
          poster="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2000&auto=format&fit=crop"
        >
          {/* In a real app, I'd use a high-quality video URL */}
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full mt-20">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl space-y-6"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="inline-block bg-red-600 text-white text-xs font-black uppercase tracking-[0.3em] px-4 py-2"
          >
            Spring Collection 2024
          </motion.span>
          
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black italic text-white leading-none tracking-tighter uppercase">
            JUST <br />
            <span className="text-transparent border-t-4 border-b-4 border-white inline-block mt-2">DEFEAT</span> <br />
            LIMITS
          </h1>
          
          <p className="text-gray-300 text-lg md:text-xl max-w-lg leading-relaxed font-medium">
            Engineered for those who never stop. Discover the all-new Alpha Series, where performance meets pure style.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <Link
              href="/shop"
              className="group relative px-8 py-4 bg-white text-black font-black uppercase text-sm tracking-widest overflow-hidden transition-colors hover:text-white"
            >
              <span className="relative z-10 flex items-center gap-3">
                Shop Now <ArrowRight size={18} />
              </span>
              <div className="absolute inset-x-0 bottom-0 h-0 bg-red-600 transition-all duration-300 group-hover:h-full" />
            </Link>
            
            <Link
              href="/shop?category=sale"
              className="px-8 py-4 border-2 border-white text-white font-black uppercase text-sm tracking-widest hover:bg-white hover:text-black transition-all"
            >
              Explore Sale
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Decorative vertical lines */}
      <div className="absolute right-12 bottom-12 hidden lg:flex flex-col items-center gap-8">
        <div className="h-24 w-px bg-white/30" />
        <span className="[writing-mode:vertical-lr] text-white/50 text-[10px] font-black uppercase tracking-[0.5em]">
          Scroll to explore
        </span>
        <div className="h-24 w-px bg-white/30 animate-pulse" />
      </div>
    </section>
  );
};

export default Hero;
