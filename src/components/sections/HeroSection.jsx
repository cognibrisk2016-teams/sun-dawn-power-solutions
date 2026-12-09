import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Calculator, ChevronLeft, ChevronRight, PhoneCall } from 'lucide-react';
import { COMPANY_INFO, HERO_STATS } from '../../data/solarData';
import { AnimatedCounter, MagneticButton } from '../MotionPrimitives';

const HERO_SLIDES = [
  {
    id: 'solar-farm',
    bgImage: '/images/hero-solar-banner.jpg',
    bgAlt: 'Sun Dawn Power Solutions black monocrystalline solar arrays and engineering team',
    title: 'Experience the Benefits',
    titleLine2: 'of Clean Solar Power',
    subtitle:
      'Every black solar panel is a step toward lower bills and cleaner energy—engineered in Nagpur for homes, offices, and industry.',
    projectThumb: '/images/installations/install-01.jpg',
    projectTitle: 'Discover Our Recent Project',
  },
  {
    id: 'residential-nagpur',
    bgImage: '/images/installations/install-01.jpg',
    bgAlt: 'Residential rooftop solar array installed in Nagpur by Sun Dawn Power Solutions',
    title: 'Rooftop Solar Built for',
    titleLine2: 'Indian Homes & Subsidies',
    subtitle:
      'Complete turnkey EPC with galvanized structures, MSEDCL net metering, and PM Surya Ghar subsidy guidance.',
    projectThumb: '/images/installations/install-02.jpg',
    projectTitle: 'View Nagpur Installations',
  },
  {
    id: 'commercial-epc',
    bgImage: '/images/commercial-solar.jpg',
    bgAlt: 'Commercial and industrial rooftop solar installation by Sun Dawn Power Solutions',
    title: 'Smart Energy Savings for',
    titleLine2: 'Homes & Businesses',
    subtitle:
      'High-efficiency solar arrays sized to cut daytime electricity expenses by up to 90% with transparent payback.',
    projectThumb: '/images/installations/install-03.jpg',
    projectTitle: 'Explore Project Portfolio',
  },
];

export function HeroSection({ onJumpToContact, onJumpToCalculator }) {
  const shouldReduceMotion = useReducedMotion();
  const [slideIdx, setSlideIdx] = useState(0);

  const currentSlide = HERO_SLIDES[slideIdx];
  const nextSlide = () => setSlideIdx((i) => (i + 1) % HERO_SLIDES.length);
  const prevSlide = () => setSlideIdx((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <section
        id="home"
        className="relative min-h-[100svh] sm:min-h-[680px] sm:h-screen sm:max-h-[920px] w-full flex flex-col justify-between pt-[72px] sm:pt-24 pb-5 sm:pb-7 overflow-hidden bg-[#1b3654]"
      >
        {/* Full-Bleed Architectural Solar Background Carousel */}
        <AnimatePresence mode="sync">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 z-0"
          >
            <img
              src={currentSlide.bgImage}
              alt={currentSlide.bgAlt}
              className="w-full h-full object-cover object-[72%_bottom] sm:object-center"
            />
            {/* Balanced Sky + Text Readability Scrim */}
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(10, 28, 52, 0.58) 0%, rgba(12, 34, 62, 0.28) 55%, rgba(12, 34, 62, 0.08) 100%), linear-gradient(180deg, rgba(10, 28, 52, 0.18) 0%, rgba(10, 28, 52, 0.05) 45%, rgba(11, 24, 20, 0.52) 100%)',
              }}
            />
          </motion.div>
        </AnimatePresence>

        {/* Center-Left Editorial Typography (Positioned cleanly in clear upper sky on mobile) */}
        <div className="relative z-10 w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 mt-2 mb-auto sm:my-auto py-1 sm:py-5">
          <div className="w-full max-w-full sm:max-w-3xl min-w-0 space-y-2.5 sm:space-y-4">
            <motion.div
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex max-w-full items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-[#0f243d]/60 backdrop-blur-md border border-white/25 text-white shadow-md text-[11px] sm:text-xs font-semibold tracking-wide overflow-hidden"
            >
              <span className="w-2 h-2 rounded-full bg-[#FCD34D] shrink-0" />
              <span className="truncate">
                SUN DAWN POWER SOLUTIONS • Nagpur Solar EPC
              </span>
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={shouldReduceMotion ? {} : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? {} : { opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="space-y-2.5 sm:space-y-3"
              >
                <h1 className="font-display text-[1.85rem] leading-[1.08] sm:text-5xl lg:text-[3.35rem] xl:text-[3.9rem] font-semibold tracking-tight text-white drop-shadow-[0_4px_24px_rgba(7,20,38,0.45)] break-words">
                  {currentSlide.title}
                  <br />
                  {currentSlide.titleLine2}
                </h1>

                <p className="text-[13px] sm:text-base xl:text-lg leading-relaxed max-w-full sm:max-w-lg text-white/95 drop-shadow-[0_2px_10px_rgba(7,20,38,0.45)] break-words">
                  {currentSlide.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>

            <motion.div
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.08 }}
              className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1"
            >
              <MagneticButton
                onClick={onJumpToContact}
                className="inline-flex items-center gap-2.5 sm:gap-3 pl-4 sm:pl-5 pr-1.5 sm:pr-2 py-1.5 sm:py-2 rounded-full font-semibold text-xs sm:text-sm bg-white text-[#10233a] hover:bg-[#eef5fd] shadow-lg transition-colors cursor-pointer"
              >
                <span>Start Today</span>
                <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#1078e8] text-white flex items-center justify-center">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </MagneticButton>

              <MagneticButton
                onClick={onJumpToCalculator}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full font-semibold text-xs sm:text-sm border border-white/45 bg-white/15 backdrop-blur-md text-white hover:bg-white/25 transition-colors cursor-pointer"
              >
                <Calculator className="w-4 h-4" />
                <span>Calculate Savings</span>
              </MagneticButton>
            </motion.div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-white/92 drop-shadow-sm">
              <span>Directed by {COMPANY_INFO.director}</span>
              <span className="opacity-55">•</span>
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#93c5fd] transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                {COMPANY_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Controls Bar: Left Slider Arrows + Mobile/Desktop Project Preview */}
        <div className="relative z-10 w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 flex items-end justify-between gap-3 pb-1 sm:pb-0">
          {/* Bottom-Left Slide Navigation */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous hero slide"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white text-[#10233a] hover:bg-[#1078e8] hover:text-white shadow-lg flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next hero slide"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white text-[#10233a] hover:bg-[#1078e8] hover:text-white shadow-lg flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Compact Mobile Recent Project Pill (Clears Bottom-Right WhatsApp FAB) */}
            <button
              type="button"
              onClick={scrollToProjects}
              className="sm:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#0f243d]/80 backdrop-blur-md border border-white/30 text-white text-[11px] font-medium shadow-md"
            >
              <span>Recent Projects</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#93c5fd]" />
            </button>
          </div>

          {/* Desktop/Tablet Floating Frosted Project Preview Card */}
          <motion.button
            type="button"
            onClick={scrollToProjects}
            whileHover={{ y: -3, scale: 1.01 }}
            transition={{ duration: 0.2 }}
            className="hidden sm:block group w-60 md:w-68 mb-11 rounded-2xl p-2.5 bg-[#1d2c27]/76 backdrop-blur-xl border border-white/25 hover:border-white/50 text-left text-white shadow-2xl cursor-pointer transition-all"
          >
            <div className="relative h-24 w-full rounded-xl overflow-hidden mb-2.5">
              <img
                src={currentSlide.projectThumb}
                alt={currentSlide.projectTitle}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded-full bg-black/35 backdrop-blur-sm text-[11px] leading-none tracking-widest text-white/90">
                •••
              </span>
            </div>
            <div className="flex items-center justify-between gap-3 px-0.5">
              <span className="w-9 h-9 rounded-full border border-white/45 group-hover:bg-[#1078e8] group-hover:border-[#1078e8] flex items-center justify-center shrink-0 transition-colors">
                <ArrowUpRight className="w-4 h-4" />
              </span>
              <span className="text-xs font-medium text-right leading-snug text-white/95">
                {currentSlide.projectTitle}
              </span>
            </div>
          </motion.button>
        </div>
      </section>

      {/* Clean Sky-Slate Metrics Strip Seamlessly Bridging Hero to Content */}
      <div className="border-y border-[#b6cbe2] bg-[#cedceb] text-[#0f1f33]">
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 py-4 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <div className="font-display text-xl sm:text-[1.75rem] font-bold text-[#0f1f33]">
                <AnimatedCounter
                  value={stat.value}
                  prefix={stat.prefix || ''}
                  suffix={stat.suffix || ''}
                />
              </div>
              <p className="text-xs font-semibold mt-0.5 text-[#1078e8]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
