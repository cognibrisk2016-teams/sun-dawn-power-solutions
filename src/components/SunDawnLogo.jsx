import React from 'react';
import { motion } from 'framer-motion';

export function SunDawnLogo({
  showText = true,
  size = 'md',
  lightOnDark = false,
  highlighted = false,
  className = '',
}) {
  const iconSizes = {
    sm: 'w-11 h-11',
    md: 'w-12 h-12 sm:w-14 sm:h-14',
    lg: 'w-16 h-16 sm:w-18 sm:h-18',
  };

  return (
    <div
      className={`inline-flex items-center gap-3.5 select-none ${
        highlighted
          ? 'bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-2xl shadow-[0_10px_28px_-6px_rgba(10,32,62,0.38)] ring-2 ring-[#1078e8]/30 border border-white'
          : ''
      } ${className}`}
    >
      <motion.div
        whileHover={{ rotate: 5, scale: 1.06 }}
        transition={{ type: 'spring', stiffness: 320, damping: 20 }}
        className={`${iconSizes[size]} relative shrink-0 rounded-xl overflow-hidden bg-gradient-to-br from-[#f8fbff] to-[#e4effc] p-1 shadow-sm ring-1 ring-[#1078e8]/25 flex items-center justify-center`}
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
        <div className="flex flex-col leading-[1.06]">
          <span
            className={`font-display font-extrabold tracking-tight text-base sm:text-lg transition-colors ${
              lightOnDark ? 'text-white' : 'text-[#0b1f38]'
            }`}
          >
            SUN DAWN
          </span>
          <span
            className={`font-display font-extrabold tracking-tight text-base sm:text-lg uppercase ${
              lightOnDark ? 'text-[#60a5fa]' : 'text-[#1078e8]'
            }`}
          >
            POWER SOLUTIONS
          </span>
        </div>
      )}
    </div>
  );
}
