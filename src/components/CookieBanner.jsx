import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Cookie, X } from 'lucide-react';
import { Link } from 'react-router-dom';

export function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const consent = localStorage.getItem('sundawn-cookie-consent');
      if (!consent) {
        const timer = setTimeout(() => setOpen(true), 2200);
        return () => clearTimeout(timer);
      }
    } catch {
      // ignore
    }
  }, []);

  const handleChoice = (status) => {
    try {
      localStorage.setItem('sundawn-cookie-consent', status);
    } catch {
      // ignore
    }
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ type: 'spring', stiffness: 220, damping: 24 }}
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-5 sm:bottom-20 sm:max-w-xs z-40 p-3.5 rounded-2xl bg-[#f4f6f4]/95 backdrop-blur-xl border border-[#c7d1c8] shadow-lg"
        >
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#e5aa3d]/15 text-[#c98a22] dark:text-[#e5aa3d] flex items-center justify-center shrink-0">
              <Cookie className="w-4 h-4" />
            </div>
            <div className="flex-1 text-xs text-[#435248]">
              <p className="font-semibold text-[#141f18] mb-1">
                Preference Storage
              </p>
              <p>
                We store only your consent preference locally. View{' '}
                <Link to="/privacy-policy" className="underline text-[#1c4d38] font-medium">
                  Privacy Policy
                </Link>
                .
              </p>
              <div className="mt-2.5 flex items-center gap-2">
                <button
                  onClick={() => handleChoice('accepted')}
                  className="px-3 py-1.5 rounded-lg text-[11px] font-semibold bg-[#163f2d] dark:bg-[#e5aa3d] text-white dark:text-[#0b1118] cursor-pointer"
                >
                  Accept
                </button>
                <button
                  onClick={() => handleChoice('essential')}
                  className="px-3 py-1.5 rounded-lg text-[11px] font-medium bg-slate-900/5 dark:bg-white/10 text-[#141c24] dark:text-white cursor-pointer"
                >
                  Essential Only
                </button>
              </div>
            </div>
            <button
              onClick={() => handleChoice('dismissed')}
              aria-label="Close cookie banner"
              className="text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
