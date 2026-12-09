import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sun } from 'lucide-react';

export function NotFoundPage() {
  useEffect(() => {
    document.title = 'Page Not Found | Sun Dawn Power Solutions';
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center pt-24 pb-20 px-4 bg-[#b0beb3] solar-glow-light text-center">
      <div className="max-w-lg p-8 sm:p-10 rounded-3xl bg-[#dde5de] border border-[#96a99a] shadow-2xl space-y-5">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-[#e5aa3d]/20 text-[#a66c14] flex items-center justify-center shadow-sm">
          <Sun className="w-8 h-8" />
        </div>
        <p className="text-xs font-semibold uppercase tracking-widest text-[#a66c14]">
          404 • Off-Grid Route
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#141f18]">
          Looks Like This Page Is Out of Sunlight
        </h1>
        <p className="text-sm text-[#2c3b32]">
          The page you requested does not exist or has been moved. Return to our homepage to explore solar solutions or calculate your savings.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm bg-[#1c4d38] text-white hover:opacity-95 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Sun Dawn Home
        </Link>
      </div>
    </main>
  );
}
