import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  BatteryCharging,
  Building2,
  CheckCircle2,
  ChevronDown,
  Cpu,
  DatabaseZap,
  Factory,
  FileCheck2,
  Home,
  Landmark,
  ShieldCheck,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import { SOLAR_SERVICES } from '../../data/solarData';
import { SectionHeader } from '../MotionPrimitives';

const ICON_MAP = {
  Home,
  Building2,
  Factory,
  Zap,
  BatteryCharging,
  Cpu,
  Wrench,
  Activity,
  FileCheck2,
  Landmark,
  ShieldCheck,
  DatabaseZap,
};

const CATEGORIES = [
  'All',
  'Residential',
  'Commercial',
  'Industrial',
  'Grid Systems',
  'Engineering',
  'Equipment',
  'Approvals',
  'Support',
];

export function SolutionsSection({ onSelectServiceEnquiry }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showAll, setShowAll] = useState(false);
  const [activeModalService, setActiveModalService] = useState(null);

  const filteredServices =
    selectedCategory === 'All'
      ? SOLAR_SERVICES
      : SOLAR_SERVICES.filter((s) => s.category === selectedCategory);

  const visibleServices =
    selectedCategory === 'All' && !showAll ? filteredServices.slice(0, 6) : filteredServices;

  return (
    <section
      id="solutions"
      className="relative py-20 lg:py-28 bg-[#d8dfd9] dark:bg-[#0b1015] solar-glow-light dark:solar-glow-dark transition-colors"
    >
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        <SectionHeader
          badge="Solar Solutions"
          title="End-to-End Solar"
          highlight="Services"
          subtitle="Select any solution to inspect key highlights or prefill your consultation request directly."
        />

        {/* Minimal Category Filter */}
        <div className="flex flex-wrap justify-center gap-1.5 mb-10">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'text-[#f7f5f0] dark:text-[#0b1015] font-semibold'
                    : 'text-[#4e5b53] dark:text-[#9aa7b4] hover:text-[#17211c] dark:hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="serviceFilterPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[#1c4535] dark:bg-[#e2a84b]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Minimal Architectural Cards Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {visibleServices.map((service, idx) => {
              const IconComp = ICON_MAP[service.iconName] || Zap;
              return (
                <motion.article
                  key={service.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  whileHover={{ y: -3 }}
                  transition={{ type: 'spring', stiffness: 240, damping: 24, delay: idx * 0.02 }}
                  className="group flex flex-col justify-between p-6 rounded-2xl bg-[#e9eeea] dark:bg-[#151e28] border border-[#b6c4b9] dark:border-white/10 hover:bg-[#cfe3d4] hover:border-[#2e7d5b] dark:hover:bg-[#13261e] dark:hover:border-[#4caf82] hover:shadow-[0_10px_28px_-12px_rgba(28,77,56,0.25)] transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-[#dde4de] dark:bg-white/[0.06] group-hover:bg-[#1c4d38] group-hover:text-white dark:group-hover:bg-[#4caf82] dark:group-hover:text-[#0b1015] text-[#1c4d38] dark:text-[#e2a84b] flex items-center justify-center transition-colors">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-medium text-[#55645a] dark:text-[#8e9ba8]">
                        {service.category}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-[#141f18] dark:text-[#eef2f5] group-hover:text-[#16422e] dark:group-hover:text-[#7ee0b3] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#435248] dark:text-[#9aa7b4] leading-relaxed line-clamp-2">
                      {service.shortDesc}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#d6ded7] dark:border-white/10 flex items-center justify-between text-xs font-semibold">
                    <button
                      onClick={() => setActiveModalService(service)}
                      className="text-[#4e5b53] dark:text-[#9aa7b4] hover:text-[#17211c] dark:hover:text-white cursor-pointer"
                    >
                      View Details
                    </button>
                    <button
                      onClick={() => onSelectServiceEnquiry(service.title)}
                      className="inline-flex items-center gap-1 text-[#1c4535] dark:text-[#e2a84b] hover:underline cursor-pointer"
                    >
                      <span>Enquire</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {selectedCategory === 'All' && (
          <div className="mt-8 text-center">
            <button
              onClick={() => setShowAll((v) => !v)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-[#f7f5f0] dark:bg-[#151e28] border border-[#d9d4c9] dark:border-white/15 text-[#17211c] dark:text-[#e2a84b] hover:border-[#b87a1e] transition-colors cursor-pointer"
            >
              <span>{showAll ? 'Show Fewer Services' : `View All ${SOLAR_SERVICES.length} Services`}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${showAll ? 'rotate-180' : ''}`}
              />
            </button>
          </div>
        )}
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {activeModalService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModalService(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-3xl overflow-hidden bg-[#f7f5f0] dark:bg-[#151e28] border border-[#d9d4c9] dark:border-white/15 shadow-2xl"
            >
              <div className="relative h-48">
                <img
                  src={activeModalService.image}
                  alt={activeModalService.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1015]/90 via-transparent to-transparent" />
                <button
                  onClick={() => setActiveModalService(null)}
                  aria-label="Close service details"
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/75 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute bottom-4 left-6 right-6">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#e2a84b]">
                    {activeModalService.category}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-white mt-1">
                    {activeModalService.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <p className="text-sm text-[#4e5b53] dark:text-[#b4c0cc] leading-relaxed">
                  {activeModalService.fullDesc}
                </p>

                <ul className="space-y-2 pt-2">
                  {activeModalService.benefits.map((b) => (
                    <li
                      key={b}
                      className="flex items-center gap-2 text-sm text-[#17211c] dark:text-white"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#1c4535] dark:text-[#69c49b] shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#e5e0d6] dark:border-white/10">
                  <button
                    onClick={() => setActiveModalService(null)}
                    className="px-4 py-2 rounded-xl text-xs font-medium text-[#4e5b53] dark:text-[#9aa7b4] cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      const title = activeModalService.title;
                      setActiveModalService(null);
                      onSelectServiceEnquiry(title);
                    }}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-semibold bg-[#1c4535] dark:bg-[#e2a84b] text-[#f7f5f0] dark:text-[#0b1015] cursor-pointer"
                  >
                    <span>Enquire About This</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
