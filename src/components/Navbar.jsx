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
          ? 'py-3.5 bg-gradient-to-b from-[#dde6de]/85 to-transparent'
          : 'py-2.5 bg-[#d8dfd9]/94 backdrop-blur-xl border-b border-[#b3c2b6]'
      }`}
    >
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 flex items-center justify-between gap-4">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7d5b] rounded-xl"
        >
          <SunDawnLogo size="md" />
        </a>

        {/* Minimal Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-1 px-2 py-1 rounded-full bg-[#f4f6f4]/85 backdrop-blur-md border border-[#c7d1c8]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === '/' && activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#f4f6f4] font-semibold'
                    : 'text-[#435248] hover:text-[#1c4d38]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[#1c4d38]"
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
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-[#1c4d38] text-[#f4f6f4] hover:bg-[#163d2c] transition-all cursor-pointer"
          >
            <span>Get Free Quote</span>
            <ArrowUpRight className="w-4 h-4" />
          </MagneticButton>

          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            className="xl:hidden w-9 h-9 rounded-full flex items-center justify-center border bg-[#f4f6f4] border-[#c7d1c8] text-[#141f18] cursor-pointer"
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
            className="xl:hidden overflow-hidden bg-[#f4f6f4]/98 backdrop-blur-xl border-b border-[#c7d1c8]"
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
                        ? 'bg-[#1c4d38]/12 text-[#1c4d38] font-semibold'
                        : 'text-[#435248]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </motion.button>
                );
              })}

              <div className="pt-3 mt-2 border-t border-[#c7d1c8] flex flex-col sm:flex-row gap-2">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm border border-[#c7d1c8] text-[#141f18]"
                >
                  <PhoneCall className="w-4 h-4" />
                  {COMPANY_INFO.phoneDisplay}
                </a>
                <button
                  onClick={() => handleNavClick('contact')}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm bg-[#1c4d38] text-[#f4f6f4] cursor-pointer"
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
