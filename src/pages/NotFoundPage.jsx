import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sun } from 'lucide-react';

export function NotFoundPage() {
  useEffect(() => {
    document.title = 'Page Not Found | Sun Dawn Power Solutions';
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center pt-24 pb-20 px-4 bg-[#efece6] dark:bg-[#0b1015] solar-glow-light dark:solar-glow-dark text-center">
      <div className="max-w-lg p-8 sm:p-10 rounded-3xl bg-[#f7f5f0] dark:bg-[#151e28] border border-[#dcd7cc] dark:border-white/10 shadow-2xl space-y-5">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-[#e5aa3d]/15 text-[#c98a22] dark:text-[#e5aa3d] flex items-center justify-center shadow-sm">
          <Sun className="w-8 h-8" />
        </div>
        <p className="text-xs font-semibold uppercase tracking-widest text-[#c98a22] dark:text-[#e5aa3d]">
          404 • Off-Grid Route
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#141c24] dark:text-white">
          Looks Like This Page Is Out of Sunlight
        </h1>
        <p className="text-sm text-[#52606d] dark:text-[#9aa7b5]">
          The page you requested does not exist or has been moved. Return to our homepage to explore solar solutions or calculate your savings.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm bg-[#163f2d] dark:bg-[#e5aa3d] text-white dark:text-[#0b1118] hover:opacity-95 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Sun Dawn Home
        </Link>
      </div>
    </main>
  );
}
