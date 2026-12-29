'use client';

import { SITE } from '../../src/config/site';
import { ContactCtas } from '../../src/components/ContactCtas';
import { LeadForm } from '../../src/components/LeadForm';

export default function ContactPage() {
  return (
    <div className="bg-white py-12 sm:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <span className="text-[11px] font-mono font-bold uppercase tracking-[0.25em] text-neutral-500">
            Contact {SITE.brandName}
          </span>
          <h1 className="mt-2 font-['Cormorant_Garamond',serif] text-[2rem] font-medium tracking-tight text-neutral-950 sm:text-5xl">
            Talk to our advisory desk
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base">
            Send your details, WhatsApp us, or call. We cover {SITE.coverage}.
          </p>

          <div className="mt-8 space-y-3 text-sm text-neutral-700">
            <p><span className="font-semibold text-neutral-950">Phone:</span> {SITE.contactNumber}</p>
            <p><span className="font-semibold text-neutral-950">Address:</span> {SITE.address}</p>
            <p className="break-words">
              <span className="font-semibold text-neutral-950">Email:</span>{' '}
              {SITE.toEmail.split(',').map((email) => email.trim()).filter(Boolean).join(', ')}
            </p>
          </div>

          <div className="mt-8">
            <ContactCtas stacked />
          </div>
        </div>

        <div className="rounded-xl border border-neutral-200 bg-neutral-50/70 p-5 sm:p-8 lg:col-span-7">
          <h2 className="mb-5 font-['Cormorant_Garamond',serif] text-2xl text-neutral-950">Send an enquiry</h2>
          <LeadForm />
        </div>
      </div>
    </div>
  );
}
