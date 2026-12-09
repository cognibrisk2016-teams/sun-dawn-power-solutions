import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield } from 'lucide-react';
import { COMPANY_INFO } from '../data/solarData';

export function PrivacyPolicyPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Privacy Policy | Sun Dawn Power Solutions';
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
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold">Privacy Policy</h1>
              <p className="text-xs text-[#556b5d] dark:text-[#8ea194]">
                Effective Date: December 2026 • {COMPANY_INFO.name}
              </p>
            </div>
          </div>

          <section className="space-y-3 text-sm sm:text-base text-[#43574a] dark:text-[#b4c4b8] leading-relaxed">
            <h2 className="font-display text-xl font-bold text-[#0f2417] dark:text-white">
              1. Information Overview
            </h2>
            <p>
              This website for <strong>{COMPANY_INFO.name}</strong> operates as a client-side informational and solar savings estimation interface. We do not run hidden tracking profiles or sell visitor information.
            </p>

            <h2 className="font-display text-xl font-bold text-[#0f2417] dark:text-white pt-3">
              2. Browser Local Storage
            </h2>
            <p>
              Your browser stores only your selected Day/Night theme preference (<code>sundawn-theme</code>) and cookie banner choice (<code>sundawn-cookie-consent</code>) locally on your device.
            </p>

            <h2 className="font-display text-xl font-bold text-[#0f2417] dark:text-white pt-3">
              3. Enquiry &amp; Direct Communication
            </h2>
            <p>
              When you choose to send a solar consultation request via WhatsApp, phone ({COMPANY_INFO.phoneDisplay}), or email ({COMPANY_INFO.email}), your contact details and electricity bill estimates are shared solely so our engineering team can prepare your solar site survey and quotation.
            </p>

            <h2 className="font-display text-xl font-bold text-[#0f2417] dark:text-white pt-3">
              4. Contact Controller
            </h2>
            <p>
              Questions regarding privacy may be directed to {COMPANY_INFO.director} at{' '}
              <a href={COMPANY_INFO.emailHref} className="underline text-emerald-700 dark:text-lime-300">
                {COMPANY_INFO.email}
              </a>{' '}
              or {COMPANY_INFO.address}.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
