'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-[8rem] md:text-[12rem] font-black italic text-gray-100 leading-none">
        ERROR
      </h1>
      <div className="relative -mt-8">
        <h2 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter">
          SOMETHING WENT <span className="text-red-600">WRONG.</span>
        </h2>
        <p className="text-gray-500 mt-4 max-w-md mx-auto">
          An unexpected error occurred. Please try again.
        </p>
        <button
          onClick={reset}
          className="mt-8 bg-black text-white px-12 py-5 font-black uppercase text-sm tracking-widest hover:bg-neutral-800 transition-colors"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
