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
          className="fixed inset-0 z-[100] pointer-events-none flex flex-col items-center justify-center bg-[#dbe7f4]"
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
              <p className="font-display font-semibold tracking-widest text-sm text-[#0f1f33]">
                SUN DAWN POWER SOLUTIONS
              </p>
              <div className="mt-2.5 w-36 h-1 rounded-full bg-[#0f1f33]/15 overflow-hidden mx-auto">
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '0%' }}
                  transition={{ duration: 0.55, ease: 'easeInOut' }}
                  className="h-full rounded-full bg-gradient-to-r from-[#1078e8] via-[#38bdf8] to-[#0f2947]"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
