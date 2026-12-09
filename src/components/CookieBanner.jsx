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
        const show = () => setOpen(true);
        const timer = setTimeout(show, 6000);
        const onScroll = () => {
          if (window.scrollY > 140) {
            show();
            window.removeEventListener('scroll', onScroll);
          }
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => {
          clearTimeout(timer);
          window.removeEventListener('scroll', onScroll);
        };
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
          className="fixed bottom-16 left-4 right-4 sm:left-1/2 sm:-translate-x-1/2 sm:right-auto sm:bottom-5 sm:w-full sm:max-w-sm z-40 p-3.5 rounded-2xl bg-[#f3f7fc]/95 backdrop-blur-xl border border-[#b6cbe2] shadow-lg"
        >
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#1078e8]/15 text-[#1078e8] flex items-center justify-center shrink-0">
              <Cookie className="w-4 h-4" />
            </div>
            <div className="flex-1 text-xs text-[#374c63]">
              <p className="font-semibold text-[#0f1f33] mb-1">
                Preference Storage
              </p>
              <p>
                We store only your consent preference locally. View{' '}
                <Link to="/privacy-policy" className="underline text-[#1078e8] font-medium">
                  Privacy Policy
                </Link>
                .
              </p>
              <div className="mt-2.5 flex items-center gap-2">
                <button
                  onClick={() => handleChoice('accepted')}
                  className="px-3 py-1.5 rounded-lg text-[11px] font-semibold bg-[#1078e8] text-white cursor-pointer"
                >
                  Accept
                </button>
                <button
                  onClick={() => handleChoice('essential')}
                  className="px-3 py-1.5 rounded-lg text-[11px] font-medium bg-[#0f1f33]/10 text-[#0f1f33] cursor-pointer"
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
