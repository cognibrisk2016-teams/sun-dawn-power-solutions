import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, PhoneCall, X, ArrowUpRight } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { COMPANY_INFO } from '../data/solarData';
import { SunDawnLogo } from './SunDawnLogo';
import { MagneticButton } from './MotionPrimitives';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'solutions', label: 'Solutions' },
  { id: 'projects', label: 'Projects' },
  { id: 'calculator', label: 'Calculator' },
  { id: 'benefits', label: 'Benefits' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isOverHero = location.pathname === '/' && !scrolled;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      if (location.pathname !== '/') return;

      const offsets = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: Infinity };
        const rect = el.getBoundingClientRect();
        return { id: item.id, top: Math.abs(rect.top - 130) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0] && offsets[0].top < 900) {
        setActiveSection(offsets[0].id);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  const handleNavClick = (sectionId) => {
    setMobileOpen(false);
    setActiveSection(sectionId);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const target = document.getElementById(sectionId);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }, 140);
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isOverHero
          ? 'py-3 bg-gradient-to-b from-[#0b2342]/28 via-[#0b2342]/8 to-transparent'
          : 'py-2.5 bg-[#dbe7f4]/94 backdrop-blur-xl border-b border-[#b6cbe2] shadow-sm'
      }`}
    >
      <div className="w-full max-w-[1600px] mx-auto px-3.5 sm:px-6 lg:px-10 xl:px-14 flex items-center justify-between gap-2 sm:gap-4">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1078e8] rounded-xl"
        >
          <SunDawnLogo size="md" lightOnDark={isOverHero} />
        </a>

        {/* Clean Translucent Frosted Nav Strip (Zero heavy white boxes) */}
        <nav
          aria-label="Primary Navigation"
          className={`hidden xl:flex items-center gap-1 px-2 py-1 rounded-full backdrop-blur-md border transition-colors ${
            isOverHero
              ? 'bg-white/15 border-white/25'
              : 'bg-[#eaf2fc]/90 border-[#b6cbe2] shadow-sm'
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === '/' && activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-4 py-1.5 rounded-full text-[13px] font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : isOverHero
                    ? 'text-white/95 hover:text-white'
                    : 'text-[#10233a] hover:text-[#1078e8]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[#1078e8] shadow-sm"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <MagneticButton
            onClick={() => handleNavClick('contact')}
            className={`hidden sm:inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              isOverHero
                ? 'bg-white/18 hover:bg-white/28 text-white border border-white/35 backdrop-blur-md shadow-md'
                : 'bg-[#0f243d] hover:bg-[#17365a] text-white shadow-md'
            }`}
          >
            <span>Get Free Quote</span>
            <span className="w-7 h-7 rounded-full bg-[#1078e8] text-white flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </MagneticButton>

          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            className={`xl:hidden w-10 h-10 rounded-full flex items-center justify-center border cursor-pointer transition-colors ${
              isOverHero
                ? 'bg-white/18 border-white/35 text-white backdrop-blur-md'
                : 'bg-[#f3f7fc] border-[#b6cbe2] text-[#10233a]'
            }`}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="xl:hidden overflow-hidden bg-[#f3f7fc]/98 backdrop-blur-xl border-b border-[#b6cbe2]"
          >
            <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = location.pathname === '/' && activeSection === item.id;
                return (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.025 }}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left px-4 py-2.5 rounded-xl font-medium text-sm flex items-center justify-between cursor-pointer ${
                      isActive
                        ? 'bg-[#1078e8]/12 text-[#1078e8] font-semibold'
                        : 'text-[#374c63]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </motion.button>
                );
              })}

              <div className="pt-3 mt-2 border-t border-[#b6cbe2] flex flex-col sm:flex-row gap-2">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm border border-[#b6cbe2] text-[#10233a]"
                >
                  <PhoneCall className="w-4 h-4" />
                  {COMPANY_INFO.phoneDisplay}
                </a>
                <button
                  onClick={() => handleNavClick('contact')}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm bg-[#1078e8] text-white cursor-pointer"
                >
                  Get Free Quote
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
