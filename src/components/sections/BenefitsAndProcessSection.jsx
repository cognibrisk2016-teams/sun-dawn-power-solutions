import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Building,
  Home,
  Leaf,
  ReceiptIndianRupee,
  Shield,
  Sparkles,
  Sun,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { BENEFITS_LIST, PROCESS_STEPS } from '../../data/solarData';
import { SectionHeader, SolarReveal } from '../MotionPrimitives';

const BENEFIT_ICONS = {
  ReceiptIndianRupee,
  TrendingUp,
  Sun,
  Sparkles,
  Shield,
  Leaf,
  Building,
  Award,
};

const INFOGRAPHIC_PILLARS = [
  {
    id: 'sunlight',
    title: 'Direct Sunlight',
    short: '300+ Sunny Days / Year',
    detail: 'Vidarbha enjoys strong solar irradiance year-round—turning unused roof space into clean daytime electricity.',
    icon: Sun,
    pinStyle: 'top-[14%] left-[24%]',
  },
  {
    id: 'bills',
    title: 'Lower Bills',
    short: 'Save up to 80–90% Monthly',
    detail: 'Bi-directional net metering credits surplus daytime units directly against your monthly MSEDCL electricity bill.',
    icon: ReceiptIndianRupee,
    pinStyle: 'top-[32%] left-[8%]',
  },
  {
    id: 'value',
    title: 'Increases Home Value',
    short: 'Long-Term Property Upgrade',
    detail: 'Solar-equipped residences command stronger resale appeal with predictable, near-zero daytime power costs.',
    icon: Home,
    pinStyle: 'top-[28%] right-[16%]',
  },
  {
    id: 'reliable',
    title: 'Reliable Energy',
    short: '25–30 Yr Output + Optional Backup',
    detail: 'Engineered with Tier-1 modules, surge protection, and hybrid lithium battery compatibility for uninterrupted power.',
    icon: Zap,
    pinStyle: 'bottom-[18%] right-[6%]',
  },
];

export function BenefitsAndProcessSection({ onJumpToContact, onJumpToCalculator }) {
  const [activePillar, setActivePillar] = useState(INFOGRAPHIC_PILLARS[0]);

  return (
    <>
      {/* Why Choose Rooftop Solar — Interactive Infographic + Minimal Grid */}
      <section
        id="benefits"
        className="relative py-20 lg:py-28 bg-[#d8dfd9] dark:bg-[#0b1015] overflow-hidden transition-colors"
      >
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
          <SectionHeader
            badge="Why Choose Rooftop Solar?"
            title="Why Choose"
            highlight="Rooftop Solar?"
            subtitle="Hover or tap any pillar on the rooftop diagram to explore how clean solar transforms daily bills, home value, and energy reliability."
          />

          {/* Interactive Visual Infographic Split (Inspired by uploaded WHY CHOOSE ROOFTOP SOLAR image) */}
          <div className="grid lg:grid-cols-12 gap-8 items-center mb-12">
            {/* Visual House Diagram with Interactive Callouts */}
            <SolarReveal direction="right" className="lg:col-span-7">
              <div className="relative rounded-3xl overflow-hidden border border-[#c7d1c8] dark:border-white/10 shadow-lg bg-[#14232c]">
                <img
                  src="/images/residential-solar.jpg"
                  alt="Why Choose Rooftop Solar diagram"
                  loading="lazy"
                  className="w-full h-[320px] sm:h-[400px] object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#091218]/80 via-[#091218]/20 to-[#091218]/35" />

                {/* 4 Interactive Infographic Callouts */}
                {INFOGRAPHIC_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  const active = activePillar.id === pillar.id;
                  return (
                    <motion.button
                      key={pillar.id}
                      type="button"
                      onMouseEnter={() => setActivePillar(pillar)}
                      onClick={() => setActivePillar(pillar)}
                      whileHover={{ scale: 1.06 }}
                      className={`hidden sm:flex absolute ${pillar.pinStyle} items-center gap-2 px-3 py-2 rounded-full border backdrop-blur-md transition-all cursor-pointer shadow-lg ${
                        active
                          ? 'bg-[#1c4d38] border-[#69c49b] text-white'
                          : 'bg-[#f4f6f4]/92 border-[#c7d1c8] text-[#141f18] hover:bg-[#1c4d38] hover:text-white hover:border-[#69c49b]'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center ${
                          active ? 'bg-[#69c49b] text-[#0b1015]' : 'bg-[#e2a84b] text-[#0b1015]'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-xs font-bold whitespace-nowrap">{pillar.title}</span>
                    </motion.button>
                  );
                })}

                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-[#0b1015]/75 backdrop-blur-md border border-white/15 text-white flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#7ee0b3] font-semibold">
                      {activePillar.short}
                    </p>
                    <p className="font-display font-bold text-base">{activePillar.title}</p>
                  </div>
                  <button
                    onClick={onJumpToCalculator}
                    className="text-xs font-semibold text-[#e8b85f] hover:underline cursor-pointer"
                  >
                    See Your kW Size →
                  </button>
                </div>
              </div>
            </SolarReveal>

            {/* Right Interactive Pillar Cards (Turns green on hover!) */}
            <SolarReveal direction="left" className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {INFOGRAPHIC_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                const active = activePillar.id === pillar.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onMouseEnter={() => setActivePillar(pillar)}
                    onClick={() => setActivePillar(pillar)}
                    className={`text-left p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                      active
                        ? 'bg-[#dce9df] dark:bg-[#13261e] border-[#2e7d5b] dark:border-[#4caf82]'
                        : 'bg-[#f4f6f4] dark:bg-[#151e28] border-[#c7d1c8] dark:border-white/10 hover:bg-[#e4efe7] hover:border-[#2e7d5b] dark:hover:bg-[#13261e] dark:hover:border-[#4caf82]'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        active
                          ? 'bg-[#1c4d38] text-white dark:bg-[#4caf82] dark:text-[#0b1015]'
                          : 'bg-[#e6ebe7] dark:bg-white/[0.06] text-[#1c4d38] dark:text-[#e2a84b]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-sm sm:text-base text-[#141f18] dark:text-white">
                        {pillar.title}
                      </h3>
                      <p className="text-xs text-[#435248] dark:text-[#9aa7b4] mt-1 leading-relaxed">
                        {pillar.detail}
                      </p>
                    </div>
                  </button>
                );
              })}
            </SolarReveal>
          </div>

          {/* 8-Point Benefits Grid (Grey-Green cards turning rich green on hover) */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#c7d1c8] dark:border-white/10 rounded-2xl overflow-hidden bg-[#f4f6f4] dark:bg-[#151e28]">
            {BENEFITS_LIST.map((item) => {
              const Icon = BENEFIT_ICONS[item.iconName] || Sun;
              return (
                <div
                  key={item.title}
                  className="group p-6 border-r border-b border-[#c7d1c8] dark:border-white/10 hover:bg-[#e1ede4] dark:hover:bg-[#13261e] transition-colors"
                >
                  <Icon className="w-5 h-5 text-[#1c4d38] dark:text-[#e2a84b] group-hover:text-[#155a3b] dark:group-hover:text-[#69c49b] mb-3 transition-colors" />
                  <h3 className="font-display text-base font-bold text-[#141f18] dark:text-[#eef2f5] group-hover:text-[#143d2b] dark:group-hover:text-[#7ee0b3] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#435248] dark:text-[#9aa7b4] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Clean Minimal 7-Step Process */}
      <section
        id="process"
        className="relative py-20 lg:py-24 bg-[#cdd7cf] dark:bg-[#101720] overflow-hidden transition-colors"
      >
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
          <SectionHeader
            badge="How It Works"
            title="7-Step Solar"
            highlight="Installation Process"
            subtitle="Structured milestones from roof survey to commissioning—interconnected with our estimator and survey booking."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PROCESS_STEPS.map((item, idx) => (
              <SolarReveal
                key={item.step}
                delay={idx * 0.03}
                className="group p-5 rounded-2xl bg-[#f4f6f4] dark:bg-[#151e28] border border-[#c7d1c8] dark:border-white/10 hover:bg-[#e1ede4] hover:border-[#2e7d5b] dark:hover:bg-[#13261e] dark:hover:border-[#4caf82] transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="font-display text-xs font-bold tracking-widest text-[#1c4d38] dark:text-[#e2a84b]">
                    STEP {item.step}
                  </span>
                  <h3 className="font-display text-base font-bold text-[#141f18] dark:text-white mt-1.5">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#435248] dark:text-[#9aa7b4] leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                {idx === 0 && onJumpToContact && (
                  <button
                    onClick={onJumpToContact}
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1c4d38] dark:text-[#e2a84b] hover:underline cursor-pointer"
                  >
                    <span>Book Step 01 Survey</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                )}
                {idx === 1 && onJumpToCalculator && (
                  <button
                    onClick={onJumpToCalculator}
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1c4d38] dark:text-[#e2a84b] hover:underline cursor-pointer"
                  >
                    <span>Estimate in Calculator</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                )}
              </SolarReveal>
            ))}

            <SolarReveal
              delay={0.22}
              className="p-5 rounded-2xl bg-[#1c4d38] dark:bg-[#182430] text-[#f4f6f4] border border-transparent dark:border-white/10 flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[#e8b85f]">
                  Ready to Begin?
                </span>
                <h3 className="font-display text-lg font-bold mt-1.5">
                  Start With a Free Site Visit
                </h3>
                <p className="mt-1.5 text-xs text-slate-200/85 leading-relaxed">
                  Our Nagpur engineering team assesses your roof and prepares an exact kW proposal.
                </p>
              </div>
              {onJumpToContact && (
                <button
                  onClick={onJumpToContact}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#e8b85f] hover:underline cursor-pointer"
                >
                  <span>Schedule Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </SolarReveal>
          </div>
        </div>
      </section>
    </>
  );
}
