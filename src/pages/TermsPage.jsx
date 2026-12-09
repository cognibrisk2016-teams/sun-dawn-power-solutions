import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileText } from 'lucide-react';
import { COMPANY_INFO } from '../data/solarData';

export function TermsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Terms & Conditions | Sun Dawn Power Solutions';
  }, []);

  return (
    <main className="min-h-screen pt-28 pb-20 bg-[#efece6] dark:bg-[#0b1015] text-[#17211c] dark:text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#1c4535] dark:text-[#e2a84b] hover:underline mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="p-6 sm:p-10 rounded-3xl bg-[#f7f5f0] dark:bg-[#151e28] border border-[#dcd7cc] dark:border-white/10 shadow-xl space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#e5aa3d]/15 text-[#c98a22] dark:text-[#e5aa3d] flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold">Terms &amp; Conditions</h1>
              <p className="text-xs text-[#556b5d] dark:text-[#8ea194]">
                Effective Date: December 2026 • {COMPANY_INFO.name}
              </p>
            </div>
          </div>

          <section className="space-y-3 text-sm sm:text-base text-[#43574a] dark:text-[#b4c4b8] leading-relaxed">
            <h2 className="font-display text-xl font-bold text-[#0f2417] dark:text-white">
              1. Indicative Calculator Estimates
            </h2>
            <p>
              All savings projections, payback periods, roof-area guidelines, and CO₂ offset metrics produced by the Solar Savings Calculator are indicative estimates for informational planning only. Actual solar output depends on roof tilt, shading, panel orientation, local weather, and utility tariff revisions.
            </p>

            <h2 className="font-display text-xl font-bold text-[#0f2417] dark:text-white pt-3">
              2. Government Subsidies &amp; Net Metering
            </h2>
            <p>
              Central Financial Assistance (CFA) under PM Surya Ghar: Muft Bijli Yojana and MSEDCL net-metering approvals are governed strictly by prevailing MNRE and state DISCOM regulations. Final eligibility and disbursement remain subject to official inspection and portal compliance.
            </p>

            <h2 className="font-display text-xl font-bold text-[#0f2417] dark:text-white pt-3">
              3. Quotations &amp; Warranties
            </h2>
            <p>
              Binding commercial quotations, structural specifications, and OEM product/performance warranties are issued in writing only after a physical rooftop survey by {COMPANY_INFO.name}.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
