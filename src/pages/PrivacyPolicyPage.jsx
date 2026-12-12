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
    <main className="min-h-screen pt-28 pb-20 bg-[#dbe7f4] text-[#0f1f33]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#1078e8] hover:underline mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="p-6 sm:p-10 rounded-3xl bg-[#f3f7fc] border border-[#b6cbe2] shadow-xl space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#1078e8]/15 text-[#1078e8] flex items-center justify-center">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold text-[#0f1f33]">Privacy Policy</h1>
              <p className="text-xs text-[#374c63]">
                Effective Date: December 2026 • {COMPANY_INFO.name} (DPDP Rules 2025 Aligned)
              </p>
            </div>
          </div>

          <section className="space-y-4 text-sm sm:text-base text-[#374c63] leading-relaxed">
            <h2 className="font-display text-xl font-bold text-[#0f1f33]">
              1. Information Overview &amp; Notice (Rule 3)
            </h2>
            <p>
              This website for <strong>{COMPANY_INFO.name}</strong> operates as a client-side informational, solar savings estimator, and consultation interface. We do not run hidden tracking profiles, third-party ad trackers, or sell visitor information. When you use our quote form, we clearly ask only for your name, mobile number, email address, city/area, solar service preference, and monthly electricity bill tier solely to prepare your solar rooftop assessment and quotation.
            </p>

            <h2 className="font-display text-xl font-bold text-[#0f1f33] pt-3">
              2. Browser Local Storage
            </h2>
            <p>
              Your browser stores only your cookie banner preference (<code>sundawn-cookie-consent</code>) locally on your device. No personal form submissions or calculation history are saved to a remote server database.
            </p>

            <h2 className="font-display text-xl font-bold text-[#0f1f33] pt-3">
              3. Direct Communication &amp; Safeguards (Rules 6 &amp; 7)
            </h2>
            <p>
              Because this site runs strictly in your browser without a backend database or user accounts, form inputs stay locally on your device until you explicitly choose to dispatch your enquiry via WhatsApp, phone (
              <a href={COMPANY_INFO.phoneHref} className="underline text-[#1078e8] font-medium">
                {COMPANY_INFO.phoneDisplay}
              </a>
              ), or email (
              <a href={COMPANY_INFO.emailHref} className="underline text-[#1078e8] font-medium">
                {COMPANY_INFO.email}
              </a>
              ). Any communication sent directly to our team is handled using access-controlled business devices solely for your solar quotation and project support.
            </p>

            <h2 className="font-display text-xl font-bold text-[#0f1f33] pt-3">
              4. Data Retention &amp; Erasure (Rule 8)
            </h2>
            <p>
              The website itself maintains zero remote server logs or visitor databases. Local browser consent preferences remain on your device until cleared in browser settings. Direct consultation details shared via WhatsApp or email are retained only for as long as needed to deliver your quotation, installation, warranty support, or statutory compliance, and can be erased promptly upon request.
            </p>

            <h2 className="font-display text-xl font-bold text-[#0f1f33] pt-3">
              5. How to Exercise Your Rights &amp; Raise a Grievance (Rule 14)
            </h2>
            <p>
              You may request access to, correction of, or deletion of enquiry details you directly shared with us—or withdraw consent and raise a privacy grievance—by emailing{' '}
              <a href={COMPANY_INFO.emailHref} className="underline text-[#1078e8] font-medium">
                {COMPANY_INFO.email}
              </a>{' '}
              or calling{' '}
              <a href={COMPANY_INFO.phoneHref} className="underline text-[#1078e8] font-medium">
                {COMPANY_INFO.phoneDisplay}
              </a>{' '}
              with the subject line <strong>&ldquo;DPDP Privacy Request / Grievance&rdquo;</strong>. Our leadership team reviews and responds to all such requests promptly.
            </p>

            <h2 className="font-display text-xl font-bold text-[#0f1f33] pt-3">
              6. Privacy &amp; Grievance Contact (Rule 9)
            </h2>
            <p>
              Questions, deletion requests, or privacy grievances may be directed to{' '}
              <strong>{COMPANY_INFO.director}</strong> (Director) at{' '}
              <a href={COMPANY_INFO.emailHref} className="underline text-[#1078e8] font-medium">
                {COMPANY_INFO.email}
              </a>
              , phone{' '}
              <a href={COMPANY_INFO.phoneHref} className="underline text-[#1078e8] font-medium">
                {COMPANY_INFO.phoneDisplay}
              </a>
              , or office address: {COMPANY_INFO.address}.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
