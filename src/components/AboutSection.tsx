import { Target, Compass, CheckCircle2 } from 'lucide-react';
import { SITE } from '../config/site';
import { ContactCtas } from './ContactCtas';

interface AboutSectionProps {
  onOpenSiteVisit: () => void;
}

export function AboutSection({ onOpenSiteVisit }: AboutSectionProps) {
  return (
    <div className="bg-white py-12 text-neutral-900 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-neutral-500 sm:text-[11px] sm:tracking-[0.25em]">
            About {SITE.brandName} · {SITE.city}
          </span>
          <h1 className="mt-2 font-['Cormorant_Garamond',serif] text-3xl font-medium tracking-tight text-neutral-950 text-balance sm:text-5xl">
            {SITE.tagline}
          </h1>
          <p className="mt-4 text-base font-normal leading-relaxed text-neutral-600 sm:text-lg">
            {SITE.brandName} helps buyers across {SITE.city} and {SITE.region} with a simpler, more transparent property journey.
          </p>
        </div>

        <div className="relative mt-10 overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50/80 p-5 sm:mt-14 sm:p-12">
          <div className="max-w-3xl">
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-neutral-500">
              The {SITE.brandName} Charter
            </span>
            <h2 className="mt-1 font-['Cormorant_Garamond',serif] text-2xl font-medium text-neutral-950 sm:text-3xl">
              Too Many Intermediaries. Too Much Confusion. Property Buying Should Be Simpler.
            </h2>
            <p className="mt-4 text-sm font-normal leading-relaxed text-neutral-600 sm:text-base">
              We connect buyers with a dedicated advisory desk, clear communication, and a process that respects your time.
            </p>
            <p className="mt-3 text-sm font-semibold text-neutral-950">
              We are your property acquisition partner, with WhatsApp and call support when you need it.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-8 border-t border-neutral-200 pt-8 text-sm sm:grid-cols-2">
              <div className="flex items-start gap-3.5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-neutral-900" />
                <div>
                  <strong className="block text-sm font-semibold text-neutral-950">Zero Lead Brokering</strong>
                  <span className="mt-0.5 block text-xs leading-relaxed text-neutral-600">
                    We do not sell your personal contact information to third-party telemarketers.
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-neutral-900" />
                <div>
                  <strong className="block text-sm font-semibold text-neutral-950">WhatsApp and Call Support</strong>
                  <span className="mt-0.5 block text-xs leading-relaxed text-neutral-600">
                    Reach us on WhatsApp or by phone. If you conclude your search, just let us know.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5 shadow-2xs sm:p-8">
            <div>
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-neutral-900 text-white">
                <Target className="h-5 w-5" />
              </div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-neutral-500">Our Purpose</span>
              <h3 className="mt-1 font-['Cormorant_Garamond',serif] text-2xl font-medium text-neutral-950">Our Mission</h3>
              <p className="mt-4 text-sm font-normal leading-relaxed text-neutral-600">
                To simplify property buying through transparent advisory, respectful communication, and real value for buyers.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-neutral-50/80 p-5 shadow-2xs sm:p-8">
            <div>
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-neutral-900 text-white">
                <Compass className="h-5 w-5" />
              </div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-neutral-500">Our Horizon</span>
              <h3 className="mt-1 font-['Cormorant_Garamond',serif] text-2xl font-bold text-neutral-950">Our Vision</h3>
              <p className="mt-4 text-sm font-normal leading-relaxed text-neutral-600">
                To be a trusted real estate brand in South India, combining clear advice with community rewards.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-stretch justify-between gap-6 rounded-xl border border-neutral-200 bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:p-8">
          <div>
            <h4 className="font-['Cormorant_Garamond',serif] text-xl font-medium text-neutral-950">
              Ready to speak with {SITE.brandName}?
            </h4>
            <p className="mt-1 text-xs text-neutral-600">
              Share your requirement, or connect instantly on WhatsApp or call.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row md:flex-wrap md:items-center">
            <ContactCtas size="sm" stacked />
            <button
              onClick={onOpenSiteVisit}
              className="w-full cursor-pointer rounded-md bg-neutral-900 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-xs transition-colors hover:bg-neutral-800 md:w-auto"
            >
              Enquire
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
