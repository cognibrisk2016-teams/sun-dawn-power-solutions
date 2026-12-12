import React from 'react';
import { ArrowRight, MapPin, PhoneCall, ShieldCheck } from 'lucide-react';
import { ABOUT_COUNTERS, COMPANY_INFO } from '../../data/solarData';
import { AnimatedCounter, SectionHeader, SolarReveal } from '../MotionPrimitives';

const DIRECTORS = [
  {
    id: 'ashish-deshpande',
    name: COMPANY_INFO.director,
    role: 'Director • Engineering & Projects',
    image: '/images/director-ashish.jpg',
    bio: 'Leads rooftop solar architecture, shadow-free system sizing, MSEDCL net metering approvals, and turnkey installation quality across Nagpur & Vidarbha.',
    showPhone: true,
  },
  {
    id: 'leadership-director',
    name: COMPANY_INFO.coDirector,
    role: 'Director • Operations & Client Care',
    image: '/images/director-leadership.jpg',
    bio: 'Guides homeowner and business consultations, PM Surya Ghar subsidy coordination, documentation clarity, and responsive after-sales support.',
    showPhone: false,
  },
];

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

        {/* Leadership & Directors Showcase */}
        <div id="directors" className="mt-16 pt-12 border-t border-[#b6cbe2]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-semibold tracking-widest uppercase mb-2.5 bg-[#1078e8]/12 text-[#1078e8] border border-[#1078e8]/25">
                <ShieldCheck className="w-3.5 h-3.5" />
                Leadership
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0f1f33]">
                Meet Our <span className="text-[#1078e8]">Directors</span>
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#374c63] max-w-md">
              Direct leadership accountability from rooftop site survey to net-metering commissioning and lifelong maintenance.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 [&>*]:min-w-0">
            {DIRECTORS.map((person, idx) => (
              <SolarReveal
                key={person.id}
                delay={idx * 0.06}
                className="group rounded-3xl bg-[#f3f7fc] border border-[#b6cbe2] hover:bg-[#e1eefb] hover:border-[#1078e8] p-5 sm:p-6 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="flex flex-col sm:flex-row items-center sm:items-stretch gap-5">
                  <div className="w-full max-w-[240px] sm:w-44 md:w-48 aspect-[4/4.5] shrink-0 rounded-2xl overflow-hidden border border-[#b6cbe2] bg-[#dbe7f4]">
                    <img
                      src={person.image}
                      alt={`${person.name} - ${person.role}`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-104"
                    />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between text-center sm:text-left space-y-4">
                    <div>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase bg-[#1078e8]/12 text-[#1078e8]">
                        {person.role}
                      </span>
                      <h4 className="font-display text-xl sm:text-2xl font-bold text-[#0f1f33] mt-2.5">
                        {person.name}
                      </h4>
                      <p className="mt-2 text-xs sm:text-sm text-[#374c63] leading-relaxed">
                        {person.bio}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#d0e0f0] flex flex-wrap items-center justify-center sm:justify-between gap-3 text-xs font-semibold">
                      {person.showPhone ? (
                        <a
                          href={COMPANY_INFO.phoneHref}
                          className="inline-flex items-center gap-1.5 text-[#0f1f33] hover:text-[#1078e8] transition-colors"
                        >
                          <PhoneCall className="w-3.5 h-3.5 text-[#1078e8]" />
                          {COMPANY_INFO.phoneDisplay}
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-[#374c63]">
                          <MapPin className="w-3.5 h-3.5 text-[#1078e8]" />
                          Trimurti Nagar, Nagpur
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={onEnquire}
                        className="inline-flex items-center gap-1 text-[#1078e8] hover:underline cursor-pointer"
                      >
                        <span>Consult With Us</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </SolarReveal>
            ))}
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
