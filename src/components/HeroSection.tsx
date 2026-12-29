'use client';

import { SITE } from '../config/site';
import { ContactCtas } from './ContactCtas';

interface HeroSectionProps {
  onOpenSiteVisit: () => void;
}

export function HeroSection({ onOpenSiteVisit }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-neutral-200 bg-white py-10 text-neutral-900 sm:py-16 lg:py-24">
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]">
        <img
          src="/assets/images/chennai_white_hero_1793381256808.jpg"
          alt=""
          className="h-full w-full object-cover object-center"
        />
      </div>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:gap-12 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="min-w-0 lg:col-span-7">
          <span className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-neutral-500 sm:text-[11px] sm:tracking-[0.25em]">
            Property Advisory · {SITE.city}
          </span>
          <h1 className="mt-4 font-['Cormorant_Garamond',serif] text-[2rem] font-medium leading-[1.12] tracking-tight text-neutral-950 sm:text-5xl lg:text-[3.4rem]">
            Buy Property. Enjoy Rewards.{' '}
            <span className="mt-1 block italic font-normal text-neutral-600">
              Be Part of Our Community.
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-neutral-600 sm:text-base">
            {SITE.brandName} helps buyers across {SITE.coverage} with clear advice, verified opportunities, and a simple way to connect. Share your requirement and our team will reach you.
          </p>

          <div className="mt-8 flex w-full flex-col gap-3 md:flex-row md:flex-wrap md:items-center">
            <button
              onClick={onOpenSiteVisit}
              className="w-full cursor-pointer rounded-md bg-neutral-900 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-neutral-800 md:w-auto"
            >
              Enquire Now
            </button>
            <ContactCtas stacked />
          </div>
        </div>

        <div className="min-w-0 rounded-xl border border-neutral-200/90 bg-neutral-50/80 p-5 sm:p-8 lg:col-span-5">
          <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-neutral-600">
            Private Client Desk
          </span>
          <h2 className="mt-3 font-['Cormorant_Garamond',serif] text-2xl font-medium text-neutral-950 sm:text-3xl">
            {SITE.tagline}
          </h2>
          <ul className="mt-6 space-y-3 text-sm text-neutral-700">
            <li>Direct advisory, without selling your enquiry.</li>
            <li>WhatsApp-first support and a clear call option.</li>
            <li>Coverage across {SITE.city} and nearby districts.</li>
            <li>Lifestyle rewards after a successful purchase.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
