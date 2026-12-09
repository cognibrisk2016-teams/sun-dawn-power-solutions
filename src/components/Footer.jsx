import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Globe, Mail, MapPin, MessageCircle, PhoneCall, Share2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/solarData';
import { SunDawnLogo } from './SunDawnLogo';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const jumpTo = (id) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 140);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0b131b] dark:bg-[#060a0f] text-white border-t border-slate-800/80">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 py-14 lg:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-3.5 bg-white/95 px-3.5 py-2.5 rounded-2xl border border-white shadow-lg">
              <SunDawnLogo size="md" showText={false} />
              <div className="leading-[1.08]">
                <p className="font-display font-extrabold text-base sm:text-lg text-[#0b1f38]">
                  SUN DAWN
                </p>
                <p className="font-display font-extrabold text-base sm:text-lg tracking-tight text-[#1078e8] uppercase">
                  POWER SOLUTIONS
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-300/85 leading-relaxed">
              Reliable rooftop solar EPC solutions for homes, commercial spaces, and industries across Nagpur &amp; Vidarbha. Directed by {COMPANY_INFO.director}.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {[
                { label: 'WhatsApp', href: COMPANY_INFO.whatsappHref, icon: MessageCircle },
                { label: 'Email', href: COMPANY_INFO.emailHref, icon: Mail },
                { label: 'Call Direct', href: COMPANY_INFO.phoneHref, icon: PhoneCall },
                { label: 'Service Network', href: '#service-areas', icon: Globe },
                { label: 'Share Consultation', href: '#contact', icon: Share2 },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={social.label}
                  title={social.label}
                  className="w-9 h-9 rounded-full bg-white/[0.08] hover:bg-[#1078e8] hover:text-white border border-white/15 flex items-center justify-center transition-colors"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-[#60a5fa] mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300/85">
              {[
                { label: 'Home', id: 'home' },
                { label: 'About Us', id: 'about' },
                { label: 'Savings Calculator', id: 'calculator' },
                { label: 'PM Surya Ghar Subsidy', id: 'subsidy' },
                { label: 'Our Projects', id: 'projects' },
                { label: 'FAQs', id: 'faqs' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => jumpTo(item.id)}
                    className="hover:text-[#f3c669] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-[#e5aa3d] mb-4">
              Solar Services
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300/85">
              {[
                'Residential Rooftop Solar',
                'Commercial Solar Systems',
                'Industrial Solar Systems',
                'On-Grid & Hybrid Systems',
                'MSEDCL Net Metering',
                'Energy Storage & Maintenance',
              ].map((service) => (
                <li key={service}>
                  <button
                    onClick={() => jumpTo('solutions')}
                    className="hover:text-[#f3c669] transition-colors cursor-pointer text-left"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-[#e5aa3d] mb-4">
              Contact Details
            </h4>
            <ul className="space-y-3 text-sm text-slate-300/85">
              <li className="flex items-start gap-2.5">
                <PhoneCall className="w-4 h-4 text-[#e5aa3d] shrink-0 mt-1" />
                <a href={COMPANY_INFO.phoneHref} className="hover:text-white font-semibold">
                  {COMPANY_INFO.phoneDisplay} ({COMPANY_INFO.phoneRaw})
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#e5aa3d] shrink-0 mt-1" />
                <a href={COMPANY_INFO.emailHref} className="hover:text-white break-all">
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#e5aa3d] shrink-0 mt-1" />
                <span>{COMPANY_INFO.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {CURRENT_YEAR} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-[#f3c669] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#f3c669] transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
