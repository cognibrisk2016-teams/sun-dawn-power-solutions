import React, { useState } from 'react';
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
        className="relative py-20 lg:py-24 bg-[#e7ebe7] dark:bg-[#0b1015] overflow-hidden transition-colors"
      >
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
          <SectionHeader
            badge="Our Office & Coverage"
            title="Visit Our Trimurti Nagar"
            highlight="Nagpur Branch"
            subtitle="Sun Dawn Power Solutions operates from our single office in Trimurti Nagar, serving residential, commercial, and industrial rooftops across Nagpur."
          />

          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 rounded-3xl bg-[#e9eeea] dark:bg-[#151e28] border border-[#b6c4b9] dark:border-white/10 hover:bg-[#dce9df] hover:border-[#2e7d5b] dark:hover:bg-[#13261e] dark:hover:border-[#4caf82] transition-all">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-[#1c4d38] dark:bg-[#e2a84b] text-[#f4f6f4] dark:text-[#0b1015]">
                  <MapPin className="w-3.5 h-3.5" />
                  {officeArea.badge}
                </span>

                <h3 className="font-display text-2xl font-bold text-[#141f18] dark:text-white">
                  {officeArea.name}
                </h3>

                <p className="text-sm text-[#435248] dark:text-[#9aa7b4] leading-relaxed">
                  {officeArea.coverage}
                </p>

                <div className="pt-3 border-t border-[#c7d1c8] dark:border-white/10 space-y-2.5 text-sm">
                  <div className="flex items-start gap-2.5 text-[#141f18] dark:text-slate-200">
                    <UserCheck className="w-4 h-4 text-[#1c4d38] dark:text-[#e2a84b] shrink-0 mt-1" />
                    <span>
                      <strong>{COMPANY_INFO.director}</strong> ({COMPANY_INFO.directorRole})
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5 text-[#141f18] dark:text-slate-200">
                    <Clock className="w-4 h-4 text-[#1c4d38] dark:text-[#e2a84b] shrink-0 mt-1" />
                    <span>{COMPANY_INFO.hours} • {officeArea.responseTime}</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-[#141f18] dark:text-slate-200">
                    <PhoneCall className="w-4 h-4 text-[#1c4d38] dark:text-[#e2a84b] shrink-0 mt-1" />
                    <a href={COMPANY_INFO.phoneHref} className="font-semibold hover:underline">
                      {COMPANY_INFO.phoneDisplay} ({COMPANY_INFO.phoneRaw})
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-[#c7d1c8] dark:border-white/10 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setForm((prev) => ({ ...prev, city: 'Trimurti Nagar, Nagpur' }));
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-semibold bg-[#1c4d38] dark:bg-[#e2a84b] text-[#f4f6f4] dark:text-[#0b1015] hover:opacity-95 cursor-pointer"
                >
                  <span>Book Site Survey</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${OFFICE_MAP_QUERY}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold border border-[#b6c4b9] dark:border-white/15 text-[#141f18] dark:text-[#e2a84b] hover:bg-black/5 dark:hover:bg-white/5"
                >
                  <span>Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col rounded-3xl overflow-hidden bg-[#e9eeea] dark:bg-[#151e28] border border-[#b6c4b9] dark:border-white/10 shadow-sm">
              <div className="px-5 py-3.5 border-b border-[#c7d1c8] dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#141f18] dark:text-white">
                  <MapPin className="w-4 h-4 text-[#1c4d38] dark:text-[#e2a84b]" />
                  <span>{COMPANY_INFO.address}</span>
                </div>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${OFFICE_MAP_QUERY}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1c4d38] dark:text-[#e2a84b] hover:underline"
                >
                  <span>Open in Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="relative flex-1 min-h-[340px] sm:min-h-[380px] bg-[#d8dfd9] dark:bg-[#0b1015]">
                <iframe
                  title="Sun Dawn Power Solutions - Trimurti Nagar Nagpur Map"
                  src={`https://maps.google.com/maps?q=${OFFICE_MAP_QUERY}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[340px] sm:min-h-[380px] border-0 dark:grayscale-[25%] dark:invert-[90%] dark:contrast-[92%]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Free Solar Quote Section */}
      <section
        id="contact"
        className="relative py-20 lg:py-28 bg-[#cdd7cf] dark:bg-[#101720] solar-glow-light dark:solar-glow-dark overflow-hidden transition-colors"
      >
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
          <SectionHeader
            badge="Free Consultation"
            title="Get Your Free"
            highlight="Solar Quote"
            subtitle="Fill in your details below and our Nagpur solar engineering team will reach out with a tailored proposal."
          />

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Direct Contact Card */}
            <SolarReveal direction="right" className="lg:col-span-5">
              <div className="p-6 sm:p-8 rounded-3xl bg-[#163128] dark:bg-[#151e28] text-[#f4f6f4] border border-[#284b3e] dark:border-white/15 shadow-lg space-y-6">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-[#e8b85f]">
                    Direct Contact
                  </span>
                  <h3 className="font-display text-2xl font-bold mt-1">{COMPANY_INFO.name}</h3>
                  <p className="text-xs text-slate-300 mt-1">
                    Residential • Commercial • Industrial Solar EPC
                  </p>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <UserCheck className="w-4 h-4 text-[#e8b85f] shrink-0 mt-1" />
                    <div>
                      <p className="text-xs text-slate-300">Director</p>
                      <p className="font-semibold">{COMPANY_INFO.director}</p>
                    </div>
                  </div>

                  <a href={COMPANY_INFO.phoneHref} className="flex items-start gap-3 group">
                    <PhoneCall className="w-4 h-4 text-[#e8b85f] shrink-0 mt-1" />
                    <div>
                      <p className="text-xs text-slate-300">Mobile / WhatsApp</p>
                      <p className="font-semibold group-hover:text-[#e8b85f] transition-colors">
                        {COMPANY_INFO.phoneDisplay} ({COMPANY_INFO.phoneRaw})
                      </p>
                    </div>
                  </a>

                  <a href={COMPANY_INFO.emailHref} className="flex items-start gap-3 group">
                    <Mail className="w-4 h-4 text-[#e8b85f] shrink-0 mt-1" />
                    <div className="break-all">
                      <p className="text-xs text-slate-300">Email</p>
                      <p className="font-semibold group-hover:text-[#e8b85f] transition-colors">
                        {COMPANY_INFO.email}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#e8b85f] shrink-0 mt-1" />
                    <div>
                      <p className="text-xs text-slate-300">Office Address</p>
                      <p className="text-sm leading-relaxed">{COMPANY_INFO.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#e8b85f] shrink-0 mt-1" />
                    <div>
                      <p className="text-xs text-slate-300">Hours</p>
                      <p className="text-sm">{COMPANY_INFO.hours}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 grid grid-cols-2 gap-3">
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs bg-[#f4f6f4] text-[#141f18] hover:opacity-95"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={buildWhatsappSummaryUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs bg-[#e2a84b] text-[#0b1015] hover:bg-[#eab864]"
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
                className="p-6 sm:p-8 rounded-3xl bg-[#f4f6f4] dark:bg-[#151e28] border border-[#b6c4b9] dark:border-white/10 shadow-sm space-y-5"
              >
                {prefillData?.sourceLabel && (
                  <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#e1ede4] dark:bg-white/[0.05] border border-[#b6c4b9] dark:border-white/10 text-xs">
                    <span className="inline-flex items-center gap-2 font-medium text-[#1c4d38] dark:text-[#e2a84b]">
                      <Link2 className="w-3.5 h-3.5 shrink-0" />
                      Linked from: <strong>{prefillData.sourceLabel}</strong>
                    </span>
                    {onClearPrefill && (
                      <button
                        type="button"
                        onClick={onClearPrefill}
                        aria-label="Clear linked selection"
                        className="text-[#435248] dark:text-[#9aa7b4] hover:text-[#141f18] dark:hover:text-white cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-semibold text-[#141f18] dark:text-[#cbd5e1] mb-1.5">
                      Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Deshmukh"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-sm bg-white dark:bg-[#0b1015] border border-[#cbd5e1] dark:border-white/15 text-[#141f18] dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#16a34a]"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-rose-500 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label className="block text-xs font-semibold text-[#141f18] dark:text-[#cbd5e1] mb-1.5">
                      Phone Number <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="10-digit mobile number"
                      value={form.mobile}
                      onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-sm bg-white dark:bg-[#0b1015] border border-[#cbd5e1] dark:border-white/15 text-[#141f18] dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#16a34a]"
                    />
                    {errors.mobile && (
                      <p className="mt-1 text-xs text-rose-500 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.mobile}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-semibold text-[#141f18] dark:text-[#cbd5e1] mb-1.5">
                      Email <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-sm bg-white dark:bg-[#0b1015] border border-[#cbd5e1] dark:border-white/15 text-[#141f18] dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#16a34a]"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-rose-500 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* City / Area */}
                  <div>
                    <label className="block text-xs font-semibold text-[#141f18] dark:text-[#cbd5e1] mb-1.5">
                      City / Area <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Manish Nagar, Nagpur"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-sm bg-white dark:bg-[#0b1015] border border-[#cbd5e1] dark:border-white/15 text-[#141f18] dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#16a34a]"
                    />
                    {errors.city && (
                      <p className="mt-1 text-xs text-rose-500 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.city}
                      </p>
                    )}
                  </div>

                  {/* Service Required */}
                  <div>
                    <label className="block text-xs font-semibold text-[#141f18] dark:text-[#cbd5e1] mb-1.5">
                      Service Required <span className="text-rose-500">*</span>
                    </label>
                    <select
                      required
                      value={form.serviceRequired}
                      onChange={(e) => setForm({ ...form, serviceRequired: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-sm bg-white dark:bg-[#0b1015] border border-[#cbd5e1] dark:border-white/15 text-[#141f18] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#16a34a]"
                    >
                      {SOLAR_SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.title}>
                          {svc.title}
                        </option>
                      ))}
                    </select>
                    {errors.serviceRequired && (
                      <p className="mt-1 text-xs text-rose-500 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.serviceRequired}
                      </p>
                    )}
                  </div>

                  {/* Monthly Electricity Bill */}
                  <div>
                    <label className="block text-xs font-semibold text-[#141f18] dark:text-[#cbd5e1] mb-1.5">
                      Monthly Electricity Bill <span className="text-rose-500">*</span>
                    </label>
                    <select
                      required
                      value={form.monthlyBill}
                      onChange={(e) => setForm({ ...form, monthlyBill: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-sm bg-white dark:bg-[#0b1015] border border-[#cbd5e1] dark:border-white/15 text-[#141f18] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#16a34a]"
                    >
                      <option value="">Select your average bill</option>
                      {BILL_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.monthlyBill && (
                      <p className="mt-1 text-xs text-rose-500 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.monthlyBill}
                      </p>
                    )}
                  </div>
                </div>

                {/* Message (optional) */}
                <div>
                  <label className="block text-xs font-semibold text-[#141f18] dark:text-[#cbd5e1] mb-1.5">
                    Message <span className="text-[#64748b] font-normal">(optional)</span>
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your site, load requirement or any questions"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl text-sm bg-white dark:bg-[#0b1015] border border-[#cbd5e1] dark:border-white/15 text-[#141f18] dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#16a34a]"
                  />
                </div>

                {submittedPreview && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-2xl bg-[#dcfce7] dark:bg-white/[0.06] border border-[#16a34a]/35 dark:border-white/15 space-y-2.5"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-[#15803d] dark:text-[#69c49b] shrink-0 mt-0.5" />
                      <div className="text-xs sm:text-sm text-[#141f18] dark:text-white">
                        <p className="font-bold">
                          Enquiry Ready (Frontend Demo Mode — {submittedPreview.timestamp})
                        </p>
                        <p className="text-[#3f4e45] dark:text-[#cbd5e1] mt-0.5">
                          This site has no backend server; click below to send your request directly to <strong>{COMPANY_INFO.name}</strong>:
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2.5 pl-7">
                      <a
                        href={buildWhatsappSummaryUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[#16a34a] text-white"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Send via WhatsApp ({COMPANY_INFO.phoneRaw})
                      </a>
                      <a
                        href={buildMailtoUrl()}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[#1c4d38] dark:bg-[#e2a84b] text-white dark:text-[#0b1015]"
                      >
                        <Mail className="w-4 h-4" />
                        Send via Email App
                      </a>
                    </div>
                  </motion.div>
                )}

                {/* Full-Width Vibrant Green Submit Button */}
                <MagneticButton
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full font-bold text-sm sm:text-base bg-[#16c25b] hover:bg-[#13aa50] text-[#052e16] shadow-md transition-colors cursor-pointer"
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
