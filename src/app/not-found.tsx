import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-[12rem] md:text-[20rem] font-black italic text-gray-100 leading-none">
        404
      </h1>
      <div className="relative -mt-16 md:-mt-24">
        <h2 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter">
          PAGE NOT <span className="text-red-600">FOUND.</span>
        </h2>
        <p className="text-gray-500 mt-4 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-block mt-8 bg-black text-white px-12 py-5 font-black uppercase text-sm tracking-widest hover:bg-neutral-800 transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
