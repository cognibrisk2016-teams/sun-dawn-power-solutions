import React, { useState } from 'react';
import { ArrowRight, Compass, HeartHandshake, MapPin, PhoneCall, ShieldCheck } from 'lucide-react';
import { ABOUT_COUNTERS, COMPANY_INFO } from '../../data/solarData';
import { AnimatedCounter, MagneticButton, SectionHeader, SolarReveal } from '../MotionPrimitives';

const DIRECTORS = [
  {
    id: 'ashish',
    name: COMPANY_INFO.director,
    role: 'Director • Engineering & Projects',
    shortRole: 'Engineering & EPC',
    image: '/images/director-ashish.jpg',
    bio: 'Leads rooftop solar architecture, shadow-free kW sizing, MSEDCL net metering approvals, and turnkey installation quality across Nagpur & Vidarbha.',
    icon: Compass,
  },
  {
    id: 'harshita',
    name: COMPANY_INFO.coDirector,
    role: 'Director • Operations & Client Care',
    shortRole: 'Operations & Client Care',
    image: '/images/director-leadership.jpg',
    bio: 'Guides homeowner and business consultations, PM Surya Ghar subsidy coordination, clear project documentation, and dedicated post-installation care.',
    icon: HeartHandshake,
  },
];

export function AboutSection({ onEnquire }) {
  const [activeDirector, setActiveDirector] = useState('ashish');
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
                  <p className="text-[11px] uppercase tracking-widest text-[#60a5fa] font-semibold">
                    In-House Solar EPC
                  </p>
                  <p className="font-display text-xl font-bold">{COMPANY_INFO.name}</p>
                  <p className="text-xs text-slate-200/85 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-[#60a5fa]" />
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

        {/* Executive Leadership Showcase — Both Portraits Left, Narrative & Credentials Right */}
        <div id="directors" className="mt-16 pt-12 border-t border-[#b6cbe2]">
          <div className="p-5 sm:p-8 lg:p-10 rounded-[2rem] bg-[#f3f7fc] border border-[#b6cbe2] shadow-lg">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center [&>*]:min-w-0">
              {/* Left Column: Side-by-Side Dual Executive Portraits */}
              <SolarReveal className="lg:col-span-6 min-w-0">
                <div className="relative p-3 sm:p-4 rounded-3xl bg-gradient-to-br from-[#0d223b] via-[#122e50] to-[#09182b] border border-[#2a4f7c]/70 shadow-xl overflow-hidden">
                  {/* Subtle Atmospheric Sapphire Glow */}
                  <div
                    aria-hidden="true"
                    className="absolute -top-16 -left-16 w-48 h-48 rounded-full bg-[#1078e8]/25 blur-3xl pointer-events-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-[#38bdf8]/15 blur-3xl pointer-events-none"
                  />

                  <div className="relative z-10 grid grid-cols-2 gap-3 sm:gap-4 items-start">
                    {DIRECTORS.map((person, idx) => {
                      const isActive = activeDirector === person.id;
                      return (
                        <div
                          key={person.id}
                          onMouseEnter={() => setActiveDirector(person.id)}
                          onClick={() => setActiveDirector(person.id)}
                          className={`group relative rounded-2xl overflow-hidden border transition-all duration-300 cursor-pointer ${
                            idx === 1 ? 'mt-4 sm:mt-7' : ''
                          } ${
                            isActive
                              ? 'border-[#60a5fa] shadow-[0_14px_30px_-10px_rgba(16,120,232,0.55)] -translate-y-0.5'
                              : 'border-white/15 hover:border-[#60a5fa]/70'
                          }`}
                        >
                          <div className="aspect-[3/3.75] bg-[#0f243d] overflow-hidden">
                            <img
                              src={person.image}
                              alt={`${person.name} — ${person.role}`}
                              loading="lazy"
                              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                            />
                          </div>

                          <div className="absolute inset-0 bg-gradient-to-t from-[#061221]/92 via-[#061221]/20 to-transparent pointer-events-none" />

                          <div className="absolute bottom-1.5 left-1.5 right-1.5 sm:bottom-3 sm:left-3 sm:right-3 p-2 sm:p-3 rounded-xl bg-[#09182b]/78 backdrop-blur-md border border-white/15 text-white">
                            <p className="text-[9px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#60a5fa] leading-tight">
                              {person.shortRole}
                            </p>
                            <p className="font-display font-bold text-[11px] sm:text-base leading-tight mt-0.5">
                              {person.name}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </SolarReveal>

              {/* Right Column: Leadership Story, Dual Profiles & Direct Action */}
              <SolarReveal className="lg:col-span-6 min-w-0 space-y-5 sm:space-y-6">
                <div>
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-semibold tracking-widest uppercase mb-3 bg-[#1078e8]/12 text-[#1078e8] border border-[#1078e8]/25">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Sun Dawn Leadership
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl lg:text-[2.1rem] font-bold text-[#0f1f33] leading-[1.15]">
                    Meet Our <span className="text-[#1078e8]">Directors</span>
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-[#374c63] leading-relaxed">
                    Every residential, commercial, and industrial solar project at Sun Dawn Power Solutions is personally overseen by our directors—combining technical rigor with warm, dependable customer care.
                  </p>
                </div>

                <div className="space-y-3">
                  {DIRECTORS.map((person) => {
                    const Icon = person.icon;
                    const isActive = activeDirector === person.id;
                    return (
                      <div
                        key={person.id}
                        onMouseEnter={() => setActiveDirector(person.id)}
                        onClick={() => setActiveDirector(person.id)}
                        className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer ${
                          isActive
                            ? 'bg-[#e1eefb] border-[#1078e8] shadow-sm'
                            : 'bg-[#e9f1fb]/70 border-[#c4d6ea] hover:bg-[#e1eefb] hover:border-[#1078e8]/60'
                        }`}
                      >
                        <div className="flex items-start gap-3.5">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                              isActive ? 'bg-[#1078e8] text-white' : 'bg-[#d4e4f7] text-[#1078e8]'
                            }`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <h4 className="font-display text-base sm:text-lg font-bold text-[#0f1f33]">
                                {person.name}
                              </h4>
                              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1078e8]">
                                {person.role}
                              </span>
                            </div>
                            <p className="mt-1.5 text-xs sm:text-sm text-[#374c63] leading-relaxed">
                              {person.bio}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <MagneticButton
                    onClick={onEnquire}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-semibold bg-[#1078e8] hover:bg-[#0b5ec2] text-white shadow-md transition-colors cursor-pointer"
                  >
                    <span>Book Leadership Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </MagneticButton>

                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-full text-xs sm:text-sm font-semibold bg-[#e4edf8] border border-[#b6cbe2] text-[#0f1f33] hover:border-[#1078e8] hover:bg-[#d8e8fa] transition-colors"
                  >
                    <PhoneCall className="w-4 h-4 text-[#1078e8]" />
                    <span>{COMPANY_INFO.phoneDisplay}</span>
                  </a>

                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4e657d] sm:ml-auto">
                    <MapPin className="w-3.5 h-3.5 text-[#1078e8]" />
                    Trimurti Nagar, Nagpur
                  </span>
                </div>
              </SolarReveal>
            </div>
          </div>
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
