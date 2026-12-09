import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  FileText,
  Landmark,
} from 'lucide-react';
import { FAQ_ITEMS, SUBSIDY_DATA } from '../../data/solarData';
import { SectionHeader } from '../MotionPrimitives';

const SUBSIDY_TABS = [
  { id: 'slabs', label: 'Subsidy Slabs' },
  { id: 'eligibility', label: 'Eligibility' },
  { id: 'steps', label: 'Application Flow' },
  { id: 'documents', label: 'Documents' },
];

export function SubsidyTestimonialsFaqSection({ onEnquireSubsidy, onJumpToCalculator }) {
  const [subsidyTab, setSubsidyTab] = useState('slabs');
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      {/* Minimal Tabbed PM Surya Ghar Section */}
      <section
        id="subsidy"
        className="relative py-20 lg:py-24 bg-[#e7ebe7] dark:bg-[#0b1015] overflow-hidden transition-colors"
      >
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
          <SectionHeader
            badge="Government Subsidy"
            title="PM Surya Ghar:"
            highlight="Muft Bijli Yojana"
            subtitle={SUBSIDY_DATA.summary}
          />

          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {SUBSIDY_TABS.map((tab) => {
              const active = subsidyTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setSubsidyTab(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#1c4d38] dark:bg-[#e2a84b] text-[#f4f6f4] dark:text-[#0b1015] border-transparent'
                      : 'bg-[#f4f6f4] dark:bg-[#151e28] text-[#435248] dark:text-[#9aa7b4] border-[#c7d1c8] dark:border-white/10 hover:bg-[#e1ede4] hover:border-[#2e7d5b]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-[#f4f6f4] dark:bg-[#151e28] border border-[#c7d1c8] dark:border-white/10 hover:border-[#2e7d5b] dark:hover:border-[#4caf82] transition-colors shadow-sm">
            <AnimatePresence mode="wait">
              {subsidyTab === 'slabs' && (
                <motion.div
                  key="slabs"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="grid sm:grid-cols-3 gap-4"
                >
                  {SUBSIDY_DATA.slabs.map((slab) => (
                    <div
                      key={slab.capacity}
                      className="p-5 rounded-2xl bg-[#e7ebe7] dark:bg-[#0b1015]/60 border border-[#c7d1c8] dark:border-white/10 hover:bg-[#d8e8dc] hover:border-[#2e7d5b] dark:hover:bg-[#13261e] transition-colors text-center"
                    >
                      <Landmark className="w-5 h-5 mx-auto text-[#1c4d38] dark:text-[#e2a84b] mb-2" />
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#1c4d38] dark:text-[#69c49b]">
                        {slab.capacity}
                      </p>
                      <p className="font-display text-2xl sm:text-3xl font-bold text-[#141f18] dark:text-white mt-1">
                        {slab.subsidy}
                      </p>
                      <p className="mt-1.5 text-xs text-[#435248] dark:text-[#9aa7b4]">{slab.note}</p>
                    </div>
                  ))}
                </motion.div>
              )}

              {subsidyTab === 'eligibility' && (
                <motion.ul
                  key="eligibility"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-3"
                >
                  {SUBSIDY_DATA.eligibility.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#435248] dark:text-[#cbd5e1]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#1c4d38] dark:text-[#69c49b] shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </motion.ul>
              )}

              {subsidyTab === 'steps' && (
                <motion.ol
                  key="steps"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-3"
                >
                  {SUBSIDY_DATA.steps.map((step, i) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 text-sm text-[#435248] dark:text-[#cbd5e1]"
                    >
                      <span className="w-6 h-6 rounded-full bg-[#1c4d38] dark:bg-[#e2a84b] text-[#f4f6f4] dark:text-[#0b1015] text-xs font-bold flex items-center justify-center shrink-0">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </motion.ol>
              )}

              {subsidyTab === 'documents' && (
                <motion.ul
                  key="documents"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="grid sm:grid-cols-2 gap-3"
                >
                  {SUBSIDY_DATA.documents.map((doc) => (
                    <li
                      key={doc}
                      className="flex items-start gap-2.5 text-sm text-[#435248] dark:text-[#cbd5e1]"
                    >
                      <FileText className="w-4 h-4 text-[#1c4d38] dark:text-[#e2a84b] shrink-0 mt-1" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>

            <div className="mt-6 pt-5 border-t border-[#d6ded7] dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 flex-wrap">
                <button
                  onClick={onEnquireSubsidy}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#1c4d38] dark:bg-[#e2a84b] text-[#f4f6f4] dark:text-[#0b1015] cursor-pointer"
                >
                  <span>Check Subsidy Eligibility</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                {onJumpToCalculator && (
                  <button
                    onClick={onJumpToCalculator}
                    className="text-xs font-semibold text-[#1c4d38] dark:text-[#e2a84b] hover:underline cursor-pointer"
                  >
                    Estimate Subsidy in Calculator →
                  </button>
                )}
              </div>

              <a
                href={SUBSIDY_DATA.officialPortal}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#435248] dark:text-[#9aa7b4] hover:text-[#141f18] dark:hover:text-white"
              >
                <span>pmsuryaghar.gov.in</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="mt-4 flex items-start gap-2.5 text-xs text-[#435248] dark:text-[#8e9ba8]">
            <AlertTriangle className="w-4 h-4 text-[#b87a1e] dark:text-[#e2a84b] shrink-0 mt-0.5" />
            <p>
              <strong>Disclaimer:</strong> CFA subsidy slabs and eligibility are governed by MNRE &amp; DISCOM rules; verify active rules on{' '}
              <a
                href={SUBSIDY_DATA.officialPortal}
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                pmsuryaghar.gov.in
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Minimal FAQ Accordion */}
      <section
        id="faqs"
        className="relative py-20 lg:py-24 bg-[#cdd7cf] dark:bg-[#101720] overflow-hidden transition-colors"
      >
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
          <SectionHeader
            badge="FAQs"
            title="Common Solar"
            highlight="Questions"
            subtitle="Concise answers on costs, subsidies, net metering, warranties, and maintenance."
          />

          <div className="grid lg:grid-cols-2 gap-4 items-start">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl bg-[#f4f6f4] dark:bg-[#151e28] border border-[#c7d1c8] dark:border-white/10 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#e1ede4] dark:hover:bg-[#13261e] transition-colors"
                  >
                    <span className="font-display font-semibold text-sm sm:text-base text-[#141f18] dark:text-white">
                      {item.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="text-[#435248] dark:text-[#e2a84b] shrink-0"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-4 pt-1 text-sm text-[#435248] dark:text-[#9aa7b4] leading-relaxed border-t border-[#d6ded7] dark:border-white/10">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
