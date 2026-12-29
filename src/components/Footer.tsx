import { ShieldCheck } from 'lucide-react';
import { SITE } from '../config/site';
import { ActivePage } from '../types';
import { ContactCtas } from './ContactCtas';

interface FooterProps {
  setActivePage: (page: ActivePage) => void;
  onOpenSiteVisit: () => void;
}

export function Footer({ setActivePage, onOpenSiteVisit }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 pb-[calc(5.25rem+env(safe-area-inset-bottom))] text-xs text-slate-600 transition-colors md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-slate-200 pb-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4 lg:col-span-2">
            <img
              src="/assets/logo/TERVOONE_logo_bg.png"
              alt={SITE.brandName}
              className="h-8 w-auto shrink-0 object-contain sm:h-11"
            />
            <p className="max-w-sm text-sm leading-relaxed text-slate-600">
              {SITE.tagline} We make property buying simple, transparent, and rewarding across {SITE.city} and Greater {SITE.city}.
            </p>
            <div className="max-w-sm space-y-1.5 rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-800">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span>Zero-Spam & Respect Promise</span>
              </div>
              <p className="text-[11px] leading-relaxed text-slate-600">
                No unwanted calls or repeated messages. We prefer WhatsApp communication, and if you are no longer interested, just let us know.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-900">Explore</h4>
            <ul className="space-y-2 text-slate-600">
              <li><button onClick={() => setActivePage('home')} className="cursor-pointer hover:text-emerald-700">Home</button></li>
              <li><button onClick={() => setActivePage('about')} className="cursor-pointer hover:text-emerald-700">About Us</button></li>
              <li><button onClick={() => setActivePage('rewards')} className="cursor-pointer hover:text-emerald-700">Rewards</button></li>
              <li><button onClick={() => setActivePage('contact')} className="cursor-pointer hover:text-emerald-700">Contact</button></li>
              <li><button onClick={onOpenSiteVisit} className="cursor-pointer font-semibold text-slate-800 hover:text-emerald-700">Enquire</button></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-900">Connect</h4>
            <p className="text-xs leading-snug text-slate-600">{SITE.address}</p>
            <p className="text-xs font-semibold text-slate-800">{SITE.contactNumber}</p>
            <div className="space-y-1 text-[11px] leading-relaxed text-slate-500">
              <p className="font-semibold text-slate-700">Covered Regions:</p>
              <p>{SITE.coverageChennai}</p>
              <p>{SITE.coverageDistricts}</p>
            </div>
            <ContactCtas size="sm" stacked />
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-[11px] text-slate-500 sm:flex-row sm:items-center">
          <div className="leading-relaxed">
            © 2026 {SITE.brandName}. All rights reserved. {SITE.address}
          </div>
          <div className="font-semibold text-slate-700">Zero Unwanted Calls Policy</div>
        </div>
      </div>
    </footer>
  );
}
