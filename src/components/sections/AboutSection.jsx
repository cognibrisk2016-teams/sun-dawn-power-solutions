import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { ABOUT_COUNTERS, COMPANY_INFO } from '../../data/solarData';
import { AnimatedCounter, SectionHeader, SolarReveal } from '../MotionPrimitives';

export function AboutSection({ onEnquire }) {
  return (
    <section
      id="about"
      className="relative py-16 lg:py-22 bg-[#dbe7f4] overflow-hidden transition-colors"
    >
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        <SectionHeader
          badge="About Us"
          title="Sun Dawn Power"
          highlight="Solutions"
          subtitle="Headquartered in Trimurti Nagar, Nagpur, we deliver transparent rooftop solar engineering for homes, institutions, and industries across Vidarbha."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center [&>*]:min-w-0">
          {/* Clean Editorial Photo */}
          <SolarReveal direction="right" className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden border border-[#b6cbe2] shadow-md group">
              <img
                src="/images/about-engineers.jpg"
                alt="Sun Dawn Power Solutions engineering team"
                loading="lazy"
                className="w-full h-[360px] sm:h-[430px] object-cover transition-transform duration-700 group-hover:scale-104"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1015]/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-3 text-white">
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-[#e8b85f] font-semibold">
                    {COMPANY_INFO.directorRole}
                  </p>
                  <p className="font-display text-xl font-bold">{COMPANY_INFO.director}</p>
                  <p className="text-xs text-slate-200/85 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-[#e8b85f]" />
                    {COMPANY_INFO.shortAddress}
                  </p>
                </div>
                <img
                  src="/images/sun-dawn-logo.jpg"
                  alt="Sun Dawn Logo"
                  className="w-11 h-11 rounded-xl object-cover ring-1 ring-white/25"
                />
              </div>
            </div>
          </SolarReveal>

          {/* Minimal Narrative + Vision / Mission */}
          <SolarReveal direction="left" className="lg:col-span-6 space-y-6">
            <div className="space-y-4">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0f1f33]">
                Honest Sizing, Leak-Proof Mounting &amp; End-to-End Care
              </h3>
              <p className="text-[#374c63] leading-relaxed">
                Led by <strong className="text-[#0f1f33]">{COMPANY_INFO.director}</strong>, our team handles everything in-house—from physical roof assessment and shadow-free design to MSEDCL net metering and PM Surya Ghar subsidy paperwork.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 pt-2 border-t border-[#b6cbe2]">
              <div>
                <h4 className="font-display font-bold text-base text-[#1078e8] mb-1.5">
                  Our Vision
                </h4>
                <p className="text-sm text-[#374c63] leading-relaxed">
                  Make clean rooftop solar an effortless, dependable asset for every Nagpur and Vidarbha household and business.
                </p>
              </div>
              <div>
                <h4 className="font-display font-bold text-base text-[#1078e8] mb-1.5">
                  Our Mission
                </h4>
                <p className="text-sm text-[#374c63] leading-relaxed">
                  Deliver IS-compliant hardware, transparent cost breakdowns, and responsive local after-sales support.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onEnquire}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1078e8] hover:underline cursor-pointer"
              >
                <span>Schedule a consultation with {COMPANY_INFO.director}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </SolarReveal>
        </div>

        {/* Minimal 4-Column Benchmark Strip */}
        <div className="mt-14 pt-8 border-t border-[#b6cbe2] grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 [&>*]:min-w-0">
          {ABOUT_COUNTERS.map((counter) => (
            <div key={counter.id}>
              <div className="font-display text-2xl sm:text-3xl font-bold text-[#0f1f33]">
                <AnimatedCounter value={counter.value} suffix={counter.suffix} />
              </div>
              <p className="text-xs sm:text-sm font-medium text-[#374c63] mt-1">
                {counter.label}
              </p>
              <p className="text-[11px] text-[#526982] mt-0.5">
                {counter.editableNote}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
