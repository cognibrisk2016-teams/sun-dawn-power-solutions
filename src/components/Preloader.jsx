import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { SunDawnLogo } from './SunDawnLogo';

export function Preloader() {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = setTimeout(() => setVisible(false), 450);
    return () => clearTimeout(timer);
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.28, ease: 'easeOut' } }}
          className="fixed inset-0 z-[100] pointer-events-none flex flex-col items-center justify-center bg-[#efece6] dark:bg-[#0b1015]"
          aria-hidden="true"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="flex flex-col items-center gap-4"
          >
            <SunDawnLogo size="lg" showText={false} />
            <div className="text-center">
              <p className="font-display font-semibold tracking-widest text-sm text-[#141c24] dark:text-[#f3f6f9]">
                SUN DAWN POWER SOLUTIONS
              </p>
              <div className="mt-2.5 w-36 h-1 rounded-full bg-slate-900/10 dark:bg-white/10 overflow-hidden mx-auto">
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '0%' }}
                  transition={{ duration: 0.55, ease: 'easeInOut' }}
                  className="h-full rounded-full bg-gradient-to-r from-[#c98a22] via-[#e5aa3d] to-[#218358]"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
