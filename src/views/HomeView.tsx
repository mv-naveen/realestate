'use client';

import { ShieldCheck, MessageCircle, MapPin, Award } from 'lucide-react';
import { SITE } from '../config/site';
import { HeroSection } from '../components/HeroSection';
import { RoadmapSection } from '../components/RoadmapSection';
import { RewardsSection } from '../components/RewardsSection';
import { CharterSection } from '../components/CharterSection';
import { LeadForm } from '../components/LeadForm';
import { ContactCtas } from '../components/ContactCtas';
import { useSite } from '../site/SiteContext';

const HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: 'Buyer-first advisory',
    text: 'Your details stay with TERVOONE. We do not sell enquiries to outside callers.',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp or call',
    text: 'Connect in the way that suits you. Our desk is ready for a quick conversation.',
  },
  {
    icon: MapPin,
    title: 'Local coverage',
    text: `Support across ${SITE.coverage}.`,
  },
  {
    icon: Award,
    title: 'Rewards after purchase',
    text: 'Successful buyers can access community privileges and milestone benefits.',
  },
];

export function HomeView() {
  const { openSiteVisit, goToPage } = useSite();

  return (
    <div>
      <HeroSection onOpenSiteVisit={openSiteVisit} />

      <section className="border-b border-slate-200 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-neutral-500">
            Why {SITE.brandName}
          </span>
          <h2 className="mt-1 font-['Cormorant_Garamond',serif] text-[1.75rem] font-medium tracking-tight text-neutral-950 sm:text-4xl">
            A simpler way to start your property journey
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {HIGHLIGHTS.map((item) => (
              <div key={item.title} className="rounded-xl border border-neutral-200 bg-white p-6 shadow-2xs">
                <item.icon className="h-5 w-5 text-neutral-900" />
                <h3 className="mt-4 text-sm font-bold text-neutral-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <RoadmapSection onOpenSiteVisit={openSiteVisit} />
      <RewardsSection onOpenSiteVisit={openSiteVisit} />
      <CharterSection onOpenSiteVisit={openSiteVisit} onReadCharter={() => goToPage('about')} />

      <section className="border-t border-neutral-200 bg-white py-12 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-neutral-500">
              Start a conversation
            </span>
            <h2 className="mt-1 font-['Cormorant_Garamond',serif] text-[1.75rem] font-medium text-neutral-950 sm:text-4xl">
              Tell us your name, phone, and place
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600">
              Share a few details and our team will contact you. Budget is optional. You can also WhatsApp or call us directly.
            </p>
            <div className="mt-6">
              <ContactCtas stacked />
            </div>
          </div>
          <div className="rounded-xl border border-neutral-200 bg-neutral-50/70 p-5 sm:p-8 lg:col-span-7">
            <LeadForm />
          </div>
        </div>
      </section>
    </div>
  );
}
