import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Link2,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
  Send,
  ShieldCheck,
  UserCheck,
  X,
} from 'lucide-react';
import { COMPANY_INFO, SERVICE_AREAS, SOLAR_SERVICES } from '../../data/solarData';
import { MagneticButton, SectionHeader, SolarReveal } from '../MotionPrimitives';

const OFFICE_MAP_QUERY = '13/7+MIG+Housing+Board+Colony,+Trimurti+Nagar,+Nagpur,+Maharashtra+440022';

const BILL_OPTIONS = [
  'Under ₹2,000 / month',
  '₹2,000 – ₹4,000 / month',
  '₹4,000 – ₹6,000 / month',
  '₹6,000 – ₹10,000 / month',
  '₹10,000 – ₹25,000 / month',
  'Above ₹25,000 / month',
];

function mapBillAmountToOption(billRaw) {
  const num = Number(billRaw);
  if (!num || Number.isNaN(num)) return '';
  if (num < 2000) return BILL_OPTIONS[0];
  if (num <= 4000) return BILL_OPTIONS[1];
  if (num <= 6000) return BILL_OPTIONS[2];
  if (num <= 10000) return BILL_OPTIONS[3];
  if (num <= 25000) return BILL_OPTIONS[4];
  return BILL_OPTIONS[5];
}

export function ServiceAreasAndContactSection({ prefillData, onClearPrefill }) {
  const [form, setForm] = useState(() => ({
    fullName: '',
    mobile: '',
    email: '',
    city: prefillData?.city || '',
    serviceRequired: prefillData?.serviceRequired || 'Residential Rooftop Solar',
    monthlyBill: mapBillAmountToOption(prefillData?.monthlyBill),
    message: prefillData?.message || '',
  }));
  const [errors, setErrors] = useState({});
  const [submittedPreview, setSubmittedPreview] = useState(null);

  const officeArea = SERVICE_AREAS[0];

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const cleanPhone = form.mobile.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      next.mobile = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.city.trim()) {
      next.city = 'Please enter your city or area.';
    }
    if (!form.serviceRequired) {
      next.serviceRequired = 'Please select the service required.';
    }
    if (!form.monthlyBill) {
      next.monthlyBill = 'Please select your average monthly bill.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmittedPreview({ ...form, timestamp: new Date().toLocaleTimeString() });
  };

  const buildWhatsappSummaryUrl = () => {
    const text = `Hello Sun Dawn Power Solutions,%0AName: ${encodeURIComponent(
      form.fullName || 'Interested Customer'
    )}%0APhone: ${encodeURIComponent(form.mobile || '-')}%0AEmail: ${encodeURIComponent(
      form.email || '-'
    )}%0ACity / Area: ${encodeURIComponent(
      form.city || 'Nagpur'
    )}%0AService Required: ${encodeURIComponent(
      form.serviceRequired
    )}%0AMonthly Bill: ${encodeURIComponent(
      form.monthlyBill || 'Not selected'
    )}%0AMessage: ${encodeURIComponent(form.message || 'Requesting Free Solar Quote')}`;
    return `${COMPANY_INFO.whatsappHref}?text=${text}`;
  };

  const buildMailtoUrl = () => {
    const subject = encodeURIComponent(`Solar Quote Enquiry - ${form.fullName || 'Website Lead'}`);
    const body = encodeURIComponent(
      `Name: ${form.fullName}\nPhone: ${form.mobile}\nEmail: ${form.email}\nCity / Area: ${form.city}\nService Required: ${form.serviceRequired}\nMonthly Electricity Bill: ${form.monthlyBill}\nMessage: ${form.message}`
    );
    return `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      {/* Single Branch Location & Interactive Map: Trimurti Nagar, Nagpur */}
      <section
        id="service-areas"
        className="relative py-20 lg:py-24 bg-[#dbe7f4] overflow-hidden transition-colors"
      >
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
          <SectionHeader
            badge="Our Office & Coverage"
            title="Visit Our Trimurti Nagar"
            highlight="Nagpur Branch"
            subtitle="Sun Dawn Power Solutions operates from our single office in Trimurti Nagar, serving residential, commercial, and industrial rooftops across Nagpur."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch [&>*]:min-w-0">
            <div className="lg:col-span-5 min-w-0 flex flex-col justify-between p-5 sm:p-8 rounded-3xl bg-[#f3f7fc] border border-[#b6cbe2] hover:bg-[#e1eefb] hover:border-[#1078e8] transition-all">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-[#1078e8] text-white">
                  <MapPin className="w-3.5 h-3.5" />
                  {officeArea.badge}
                </span>

                <h3 className="font-display text-2xl font-bold text-[#0f1f33]">
                  {officeArea.name}
                </h3>

                <p className="text-sm text-[#374c63] leading-relaxed">
                  {officeArea.coverage}
                </p>

                <div className="pt-3 border-t border-[#d0e0f0] space-y-2.5 text-sm">
                  <div className="flex items-start gap-2.5 text-[#0f1f33]">
                    <UserCheck className="w-4 h-4 text-[#1078e8] shrink-0 mt-1" />
                    <span>
                      <strong>{COMPANY_INFO.director}</strong> ({COMPANY_INFO.directorRole})
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5 text-[#0f1f33]">
                    <Clock className="w-4 h-4 text-[#1078e8] shrink-0 mt-1" />
                    <span>{COMPANY_INFO.hours} • {officeArea.responseTime}</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-[#0f1f33]">
                    <PhoneCall className="w-4 h-4 text-[#1078e8] shrink-0 mt-1" />
                    <a href={COMPANY_INFO.phoneHref} className="font-semibold hover:underline">
                      {COMPANY_INFO.phoneDisplay} ({COMPANY_INFO.phoneRaw})
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-[#d0e0f0] flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setForm((prev) => ({ ...prev, city: 'Trimurti Nagar, Nagpur' }));
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-semibold bg-[#1078e8] hover:bg-[#0b5ec2] text-white transition-colors cursor-pointer"
                >
                  <span>Book Site Survey</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${OFFICE_MAP_QUERY}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold border border-[#b6cbe2] text-[#0f1f33] hover:bg-[#e1eefb]"
                >
                  <span>Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col rounded-3xl overflow-hidden bg-[#f3f7fc] border border-[#b6cbe2] shadow-sm">
              <div className="px-5 py-3.5 border-b border-[#d0e0f0] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0f1f33]">
                  <MapPin className="w-4 h-4 text-[#1078e8]" />
                  <span>{COMPANY_INFO.address}</span>
                </div>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${OFFICE_MAP_QUERY}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1078e8] hover:underline"
                >
                  <span>Open in Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="relative flex-1 min-h-[340px] sm:min-h-[380px] bg-[#cedceb]">
                <iframe
                  title="Sun Dawn Power Solutions - Trimurti Nagar Nagpur Map"
                  src={`https://maps.google.com/maps?q=${OFFICE_MAP_QUERY}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[340px] sm:min-h-[380px] border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Free Solar Quote Section */}
      <section
        id="contact"
        className="relative py-20 lg:py-28 bg-[#cedceb] solar-glow-light overflow-hidden transition-colors"
      >
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
          <SectionHeader
            badge="Free Consultation"
            title="Get Your Free"
            highlight="Solar Quote"
            subtitle="Fill in your details below and our Nagpur solar engineering team will reach out with a tailored proposal."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start [&>*]:min-w-0">
            {/* Left Direct Contact Card */}
            <SolarReveal direction="right" className="lg:col-span-5 min-w-0">
              <div className="p-5 sm:p-8 rounded-3xl bg-[#0f243d] text-white border border-[#1d395b] shadow-lg space-y-6">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-[#60a5fa]">
                    Direct Contact
                  </span>
                  <h3 className="font-display text-2xl font-bold mt-1">{COMPANY_INFO.name}</h3>
                  <p className="text-xs text-slate-300 mt-1">
                    Residential • Commercial • Industrial Solar EPC
                  </p>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <UserCheck className="w-4 h-4 text-[#60a5fa] shrink-0 mt-1" />
                    <div>
                      <p className="text-xs text-slate-300">Director</p>
                      <p className="font-semibold">{COMPANY_INFO.director}</p>
                    </div>
                  </div>

                  <a href={COMPANY_INFO.phoneHref} className="flex items-start gap-3 group">
                    <PhoneCall className="w-4 h-4 text-[#60a5fa] shrink-0 mt-1" />
                    <div>
                      <p className="text-xs text-slate-300">Mobile / WhatsApp</p>
                      <p className="font-semibold group-hover:text-[#60a5fa] transition-colors">
                        {COMPANY_INFO.phoneDisplay} ({COMPANY_INFO.phoneRaw})
                      </p>
                    </div>
                  </a>

                  <a href={COMPANY_INFO.emailHref} className="flex items-start gap-3 group">
                    <Mail className="w-4 h-4 text-[#60a5fa] shrink-0 mt-1" />
                    <div className="break-all">
                      <p className="text-xs text-slate-300">Email</p>
                      <p className="font-semibold group-hover:text-[#60a5fa] transition-colors">
                        {COMPANY_INFO.email}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#60a5fa] shrink-0 mt-1" />
                    <div>
                      <p className="text-xs text-slate-300">Office Address</p>
                      <p className="text-sm leading-relaxed">{COMPANY_INFO.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#60a5fa] shrink-0 mt-1" />
                    <div>
                      <p className="text-xs text-slate-300">Hours</p>
                      <p className="text-sm">{COMPANY_INFO.hours}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 grid grid-cols-2 gap-3">
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs bg-white text-[#0f1f33] hover:bg-[#e1eefb]"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={buildWhatsappSummaryUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs bg-[#1078e8] text-white hover:bg-[#0b5ec2]"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </SolarReveal>

            {/* Right Reference-Style Clean Form */}
            <SolarReveal direction="left" className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="p-5 sm:p-8 rounded-3xl bg-[#f3f7fc] border border-[#b6cbe2] shadow-sm space-y-5"
              >
                {prefillData?.sourceLabel && (
                  <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#e1eefb] border border-[#9cc2ea] text-xs">
                    <span className="inline-flex items-center gap-2 font-medium text-[#1078e8]">
                      <Link2 className="w-3.5 h-3.5 shrink-0" />
                      Linked from: <strong>{prefillData.sourceLabel}</strong>
                    </span>
                    {onClearPrefill && (
                      <button
                        type="button"
                        onClick={onClearPrefill}
                        aria-label="Clear linked selection"
                        className="text-[#374c63] hover:text-[#0f1f33] cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-semibold text-[#0f1f33] mb-1.5">
                      Full Name <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Deshmukh"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-sm bg-white border border-[#b6cbe2] text-[#0f1f33] placeholder:text-[#647b94] focus:outline-none focus:ring-2 focus:ring-[#1078e8]"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label className="block text-xs font-semibold text-[#0f1f33] mb-1.5">
                      Phone Number <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="10-digit mobile number"
                      value={form.mobile}
                      onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-sm bg-white border border-[#b6cbe2] text-[#0f1f33] placeholder:text-[#647b94] focus:outline-none focus:ring-2 focus:ring-[#1078e8]"
                    />
                    {errors.mobile && (
                      <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.mobile}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-semibold text-[#0f1f33] mb-1.5">
                      Email <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-sm bg-white border border-[#b6cbe2] text-[#0f1f33] placeholder:text-[#647b94] focus:outline-none focus:ring-2 focus:ring-[#1078e8]"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* City / Area */}
                  <div>
                    <label className="block text-xs font-semibold text-[#0f1f33] mb-1.5">
                      City / Area <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Manish Nagar, Nagpur"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-sm bg-white border border-[#b6cbe2] text-[#0f1f33] placeholder:text-[#647b94] focus:outline-none focus:ring-2 focus:ring-[#1078e8]"
                    />
                    {errors.city && (
                      <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.city}
                      </p>
                    )}
                  </div>

                  {/* Service Required */}
                  <div>
                    <label className="block text-xs font-semibold text-[#0f1f33] mb-1.5">
                      Service Required <span className="text-rose-600">*</span>
                    </label>
                    <select
                      required
                      value={form.serviceRequired}
                      onChange={(e) => setForm({ ...form, serviceRequired: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-sm bg-white border border-[#b6cbe2] text-[#0f1f33] focus:outline-none focus:ring-2 focus:ring-[#1078e8]"
                    >
                      {SOLAR_SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.title}>
                          {svc.title}
                        </option>
                      ))}
                    </select>
                    {errors.serviceRequired && (
                      <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.serviceRequired}
                      </p>
                    )}
                  </div>

                  {/* Monthly Electricity Bill */}
                  <div>
                    <label className="block text-xs font-semibold text-[#0f1f33] mb-1.5">
                      Monthly Electricity Bill <span className="text-rose-600">*</span>
                    </label>
                    <select
                      required
                      value={form.monthlyBill}
                      onChange={(e) => setForm({ ...form, monthlyBill: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-sm bg-white border border-[#b6cbe2] text-[#0f1f33] focus:outline-none focus:ring-2 focus:ring-[#1078e8]"
                    >
                      <option value="">Select your average bill</option>
                      {BILL_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.monthlyBill && (
                      <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.monthlyBill}
                      </p>
                    )}
                  </div>
                </div>

                {/* Message (optional) */}
                <div>
                  <label className="block text-xs font-semibold text-[#0f1f33] mb-1.5">
                    Message <span className="text-[#4e657d] font-normal">(optional)</span>
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your site, load requirement or any questions"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl text-sm bg-white border border-[#b6cbe2] text-[#0f1f33] placeholder:text-[#647b94] focus:outline-none focus:ring-2 focus:ring-[#1078e8]"
                  />
                </div>

                {submittedPreview && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-2xl bg-[#e1eefb] border border-[#1078e8]/40 space-y-2.5"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-[#1078e8] shrink-0 mt-0.5" />
                      <div className="text-xs sm:text-sm text-[#0f1f33]">
                        <p className="font-bold">
                          Enquiry Ready (Frontend Demo Mode — {submittedPreview.timestamp})
                        </p>
                        <p className="text-[#374c63] mt-0.5">
                          This site has no backend server; click below to send your request directly to <strong>{COMPANY_INFO.name}</strong>:
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2.5 pl-7">
                      <a
                        href={buildWhatsappSummaryUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[#1078e8] text-white"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Send via WhatsApp ({COMPANY_INFO.phoneRaw})
                      </a>
                      <a
                        href={buildMailtoUrl()}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[#0f243d] text-white"
                      >
                        <Mail className="w-4 h-4" />
                        Send via Email App
                      </a>
                    </div>
                  </motion.div>
                )}

                {/* DPDP Rule 3 Clear Pre-Collection Data Notice */}
                <div className="p-3.5 rounded-2xl bg-[#e4edf8] border border-[#b6cbe2] flex items-start gap-2.5 text-[11px] sm:text-xs text-[#374c63] leading-relaxed">
                  <ShieldCheck className="w-4 h-4 text-[#1078e8] shrink-0 mt-0.5" />
                  <p>
                    <strong className="text-[#0f1f33]">Data Notice (DPDP Rule 3):</strong> Your name, phone number, email, city, service type, and electricity bill are collected solely to prepare your solar site survey and quotation. Nothing is stored in a remote database—details stay on your device until you choose WhatsApp or Email. You can review retention, erasure, and rights in our{' '}
                    <Link to="/privacy-policy" className="font-semibold text-[#1078e8] underline">
                      Privacy Policy
                    </Link>
                    .
                  </p>
                </div>

                {/* Full-Width Electric Blue Submit Button Synced to Reference */}
                <MagneticButton
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full font-bold text-sm sm:text-base bg-[#1078e8] hover:bg-[#0b5ec2] text-white shadow-md transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Get My Free Quote</span>
                </MagneticButton>
              </form>
            </SolarReveal>
          </div>
        </div>
      </section>
    </>
  );
}
