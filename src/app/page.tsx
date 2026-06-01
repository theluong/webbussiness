import Hero from '@/components/home/Hero';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      
      {/* Category Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="relative h-[600px] overflow-hidden group">
            <Image
              src="https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=1000&auto=format&fit=crop"
              alt="Men's Collection"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
            <div className="absolute bottom-12 left-12 space-y-4">
              <h3 className="text-4xl font-black italic text-white uppercase tracking-tighter">
                MEN&apos;S <br /> COLLECTION
              </h3>
              <Link
                href="/shop?category=men"
                className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 text-xs font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-colors"
              >
                Shop Now <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="relative h-[600px] overflow-hidden group">
            <Image
              src="https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=1000&auto=format&fit=crop"
              alt="Women's Collection"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
            <div className="absolute bottom-12 left-12 space-y-4">
              <h3 className="text-4xl font-black italic text-white uppercase tracking-tighter">
                WOMEN&apos;S <br /> COLLECTION
              </h3>
              <Link
                href="/shop?category=women"
                className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 text-xs font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-colors"
              >
                Shop Now <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FeaturedProducts />

      {/* Philosophy Section */}
      <section className="bg-zinc-950 text-white py-32 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-20">
          <div className="w-full md:w-1/2 space-y-8">
            <span className="text-red-600 text-xs font-black uppercase tracking-[0.4em]">Our Philosophy</span>
            <h2 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter leading-tight">
              EVOLUTION <br /> IS IN OUR <br /> <span className="text-transparent border-b-4 border-white">DNA.</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed font-light">
              We don&apos;t believe in perfection. We believe in the pursuit. Every stitch, every fiber, every curve is engineered to bring you closer to your breakthrough.
            </p>
            <div className="pt-4">
               <button className="bg-red-600 text-white px-10 py-5 font-black uppercase text-sm tracking-widest hover:bg-white hover:text-black transition-colors">
                   The Story of PSG
               </button>
            </div>
          </div>
          <div className="w-full md:w-1/2 relative aspect-[3/4] md:aspect-auto md:h-[700px]">
             <Image
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop"
              alt="Athlete"
              fill
              className="object-cover grayscale"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
