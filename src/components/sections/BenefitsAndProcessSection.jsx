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
        className="relative py-20 lg:py-28 bg-[#dbe7f4] overflow-hidden transition-colors"
      >
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
          <SectionHeader
            badge="Why Choose Rooftop Solar?"
            title="Why Choose"
            highlight="Rooftop Solar?"
            subtitle="Hover or tap any pillar on the rooftop diagram to explore how clean solar transforms daily bills, home value, and energy reliability."
          />

          {/* Interactive Visual Infographic Split (Inspired by uploaded WHY CHOOSE ROOFTOP SOLAR image) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12 [&>*]:min-w-0">
            {/* Visual House Diagram with Interactive Callouts */}
            <SolarReveal direction="right" className="lg:col-span-7">
              <div className="relative rounded-3xl overflow-hidden border border-[#b6cbe2] shadow-lg bg-[#0f243d]">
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
                          ? 'bg-[#1078e8] border-[#7cc0fb] text-white'
                          : 'bg-[#f3f7fc]/92 border-[#b6cbe2] text-[#0f1f33] hover:bg-[#1078e8] hover:text-white hover:border-[#7cc0fb]'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center ${
                          active ? 'bg-white text-[#1078e8]' : 'bg-[#1078e8] text-white'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-xs font-bold whitespace-nowrap">{pillar.title}</span>
                    </motion.button>
                  );
                })}

                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-[#0b1b2e]/80 backdrop-blur-md border border-white/15 text-white flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#60a5fa] font-semibold">
                      {activePillar.short}
                    </p>
                    <p className="font-display font-bold text-base">{activePillar.title}</p>
                  </div>
                  <button
                    onClick={onJumpToCalculator}
                    className="text-xs font-semibold text-[#93c5fd] hover:underline cursor-pointer"
                  >
                    See Your kW Size →
                  </button>
                </div>
              </div>
            </SolarReveal>

            {/* Right Interactive Pillar Cards (Turns green on hover!) */}
            <SolarReveal direction="left" className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 [&>*]:min-w-0">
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
                        ? 'bg-[#e1eefb] border-[#1078e8]'
                        : 'bg-[#f3f7fc] border-[#b6cbe2] hover:bg-[#e1eefb] hover:border-[#1078e8]'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        active
                          ? 'bg-[#1078e8] text-white'
                          : 'bg-[#e1ecf8] text-[#1078e8]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-sm sm:text-base text-[#0f1f33]">
                        {pillar.title}
                      </h3>
                      <p className="text-xs text-[#374c63] mt-1 leading-relaxed">
                        {pillar.detail}
                      </p>
                    </div>
                  </button>
                );
              })}
            </SolarReveal>
          </div>

          {/* 8-Point Benefits Grid (Cool slate cards turning vibrant sky-blue on hover) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#b6cbe2] rounded-2xl overflow-hidden bg-[#f3f7fc] [&>*]:min-w-0">
            {BENEFITS_LIST.map((item) => {
              const Icon = BENEFIT_ICONS[item.iconName] || Sun;
              return (
                <div
                  key={item.title}
                  className="group p-6 border-r border-b border-[#b6cbe2] hover:bg-[#e1eefb] transition-colors"
                >
                  <Icon className="w-5 h-5 text-[#1078e8] group-hover:text-[#0b5ec2] mb-3 transition-colors" />
                  <h3 className="font-display text-base font-bold text-[#0f1f33] group-hover:text-[#0b5ec2] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#374c63] leading-relaxed">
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
        className="relative py-20 lg:py-24 bg-[#cedceb] overflow-hidden transition-colors"
      >
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
          <SectionHeader
            badge="How It Works"
            title="7-Step Solar"
            highlight="Installation Process"
            subtitle="Structured milestones from roof survey to commissioning—interconnected with our estimator and survey booking."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 [&>*]:min-w-0">
            {PROCESS_STEPS.map((item, idx) => (
              <SolarReveal
                key={item.step}
                delay={idx * 0.03}
                className="group p-5 rounded-2xl bg-[#f3f7fc] border border-[#b6cbe2] hover:bg-[#e1eefb] hover:border-[#1078e8] transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="font-display text-xs font-bold tracking-widest text-[#1078e8]">
                    STEP {item.step}
                  </span>
                  <h3 className="font-display text-base font-bold text-[#0f1f33] mt-1.5">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#374c63] leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                {idx === 0 && onJumpToContact && (
                  <button
                    onClick={onJumpToContact}
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1078e8] hover:underline cursor-pointer"
                  >
                    <span>Book Step 01 Survey</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                )}
                {idx === 1 && onJumpToCalculator && (
                  <button
                    onClick={onJumpToCalculator}
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1078e8] hover:underline cursor-pointer"
                  >
                    <span>Estimate in Calculator</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                )}
              </SolarReveal>
            ))}

            <SolarReveal
              delay={0.22}
              className="p-5 rounded-2xl bg-[#0f243d] text-white border border-[#1d395b] flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[#60a5fa]">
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
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#60a5fa] hover:underline cursor-pointer"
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
