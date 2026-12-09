import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Calculator, PhoneCall } from 'lucide-react';
import { COMPANY_INFO, HERO_STATS } from '../../data/solarData';
import { AnimatedCounter, MagneticButton } from '../MotionPrimitives';

export function HeroSection({ onJumpToContact, onJumpToCalculator }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-8px)] flex flex-col justify-between pt-20 sm:pt-24 pb-0 overflow-hidden bg-gradient-to-br from-[#c1cdc3] via-[#ced9d0] to-[#aabbb0]"
    >
      {/* Subtle Sunlight Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(50% 55% at 72% 45%, rgba(255, 255, 255, 0.45) 0%, rgba(134, 227, 183, 0.14) 50%, transparent 75%)',
        }}
      />

      {/* Responsive Hero Layout: Compact on 660px Laptops, Balanced Full-Screen on 1080p Wide Screens */}
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 pt-1 pb-3 lg:py-4 my-auto">
        <div className="grid lg:grid-cols-12 gap-5 xl:gap-8 items-center">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-5 xl:col-span-5 min-w-0 space-y-3.5 xl:space-y-5 z-20">
            <motion.div
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 150, damping: 22 }}
              className="inline-flex max-w-full items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full border bg-[#dce5dd] border-[#96aa9a] text-[#184431] text-[11px] sm:text-xs font-medium tracking-wide"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#2e7d5b] shrink-0" />
              <span className="truncate">Nagpur’s Rooftop Solar Partner • PM Surya Ghar Ready</span>
            </motion.div>

            <motion.h1
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 140, damping: 22, delay: 0.05 }}
              className="font-display text-[2rem] sm:text-5xl lg:text-[3.25rem] xl:text-[3.75rem] 2xl:text-[4.15rem] font-bold tracking-tight leading-[1.08] text-[#141f18] break-words"
            >
              Power Your Future With{' '}
              <span className="text-[#184431]">Clean Solar Energy.</span>
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 140, damping: 22, delay: 0.1 }}
              className="text-sm sm:text-base xl:text-lg leading-relaxed max-w-xl text-[#2e3d34]"
            >
              Architectural residential, commercial, and industrial solar installations across Nagpur—handled end-to-end with net metering and subsidy support.
            </motion.p>

            <motion.div
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 140, damping: 22, delay: 0.15 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <MagneticButton
                onClick={onJumpToContact}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm bg-[#1c4d38] text-white hover:bg-[#163d2c] transition-colors cursor-pointer shadow-md"
              >
                <span>Get Free Solar Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>

              <MagneticButton
                onClick={onJumpToCalculator}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-semibold text-sm border bg-[#dce5dd] text-[#141f18] border-[#96aa9a] hover:bg-[#c3dcc9] hover:border-[#2e7d5b] transition-colors cursor-pointer"
              >
                <Calculator className="w-4 h-4 text-[#1c4d38]" />
                <span>Calculate Your Savings</span>
              </MagneticButton>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? {} : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.22 }}
              className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-0.5 text-xs sm:text-sm text-[#2e3d34]"
            >
              <span>Directed by {COMPANY_INFO.director}</span>
              <span className="opacity-45">•</span>
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 font-semibold text-[#184431] hover:underline"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                {COMPANY_INFO.phoneDisplay}
              </a>
            </motion.div>
          </div>

          {/* Right: 3D Black-Panel Solar House Diorama */}
          <div className="lg:col-span-7 xl:col-span-7 min-w-0 relative flex items-center justify-center">
            <motion.div
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 20, scale: 0.96 }}
              animate={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : {
                      opacity: 1,
                      y: [0, -10, 0],
                      scale: 1,
                    }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0.25 }
                  : {
                      opacity: { duration: 0.5 },
                      scale: { type: 'spring', stiffness: 110, damping: 18 },
                      y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
                    }
              }
              className="w-full max-w-[650px] xl:max-w-[820px] 2xl:max-w-[920px] select-none"
            >
              <svg
                viewBox="0 0 1018 570"
                className="w-full h-auto drop-shadow-sm"
                role="img"
                aria-label="Modern solar home with sleek black rooftop solar panels"
              >
                <defs>
                  <radialGradient id="islandShadow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="rgba(20,31,24,0.34)" />
                    <stop offset="70%" stopColor="rgba(20,31,24,0.12)" />
                    <stop offset="100%" stopColor="rgba(0,0,0,0)" />
                  </radialGradient>
                </defs>
                <ellipse cx="509" cy="518" rx="465" ry="42" fill="url(#islandShadow)" />
                <image
                  href="/images/hero-solar-island.png"
                  x="0"
                  y="0"
                  width="1018"
                  height="535"
                />
              </svg>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Minimal Metrics Bar Positioned Cleanly Above the Fold */}
      <div className="relative z-10 border-t border-[#91a595] bg-[#cad5cc]/92 backdrop-blur-md text-[#141f18]">
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 py-2.5 lg:py-3.5 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <div className="font-display text-2xl sm:text-[1.75rem] font-bold">
                <AnimatedCounter
                  value={stat.value}
                  prefix={stat.prefix || ''}
                  suffix={stat.suffix || ''}
                />
              </div>
              <p className="text-xs font-medium mt-0.5 text-[#1c4d38]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
