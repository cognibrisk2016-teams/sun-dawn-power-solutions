import React from 'react';
import { motion } from 'framer-motion';

export function SunDawnLogo({ showText = true, size = 'md', lightOnDark = false, className = '' }) {
  const iconSizes = {
    sm: 'w-9 h-9',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
  };

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <motion.div
        whileHover={{ rotate: 5, scale: 1.05 }}
        transition={{ type: 'spring', stiffness: 320, damping: 20 }}
        className={`${iconSizes[size]} relative shrink-0 rounded-xl overflow-hidden bg-white/95 dark:bg-[#131c26] p-1 shadow-sm ring-1 ring-slate-900/10 dark:ring-white/15 flex items-center justify-center`}
      >
        <svg viewBox="0 0 120 120" className="w-full h-full" fill="none" aria-hidden="true">
          <path d="M60 8L63.8 26H56.2L60 8Z" fill="#E5A93B" />
          <path d="M38 13L47 28L41 31L38 13Z" fill="#E5A93B" />
          <path d="M82 13L79 31L73 28L82 13Z" fill="#E5A93B" />
          <path d="M21 25L36 37L31.5 42L21 25Z" fill="#E5A93B" />
          <path d="M99 25L88.5 42L84 37L99 25Z" fill="#E5A93B" />
          <path d="M12 43L29 47L27 53L12 43Z" fill="#E5A93B" />
          <path d="M108 43L93 53L91 47L108 43Z" fill="#E5A93B" />
          <path d="M36 56C36 42.7452 46.7452 32 60 32C73.2548 32 84 42.7452 84 56H36Z" fill="#D9901C" />
          <path d="M18 44C18 74 34 98 56 105C54 81 42 62 18 44Z" fill="#218358" />
          <path
            d="M24 55C37 66 47 82 52 99"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            className="dark:stroke-[#131c26]"
          />
          <path d="M58 60H100C98 84 82 101 60 105L58 60Z" fill="#163F2D" className="dark:fill-[#266B4F]" />
          <path
            d="M58 72.5H98M59 86H90M72.5 60L69.5 102M86 60L81.5 96"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            className="dark:stroke-[#F0C264]"
          />
        </svg>
      </motion.div>

      {showText && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-display font-bold tracking-tight text-base sm:text-lg transition-colors ${
              lightOnDark ? 'text-white' : 'text-[#141c24] dark:text-[#f3f6f9]'
            }`}
          >
            SUN DAWN
          </span>
          <span
            className={`text-[10px] font-semibold tracking-[0.22em] uppercase mt-0.5 ${
              lightOnDark ? 'text-[#f0c264]' : 'text-[#c98a22] dark:text-[#e5aa3d]'
            }`}
          >
            POWER SOLUTIONS
          </span>
        </div>
      )}
    </div>
  );
}
