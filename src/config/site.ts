/**
 * Shared brand and contact details.
 * Update values here once; the website, CTAs, and lead emails all read from this file.
 *
 * SMTP password stays in .env as SMTP_PASS. Do not put secrets in this file.
 */
export const SITE = {
  brandName: 'TERVOONE',
  tagline: 'One Platform. More Possibilities.',
  legalName: 'TERVOONE',
  // founded: '4-Oct-2026',

  fromEmail: 'demomvn@gmail.com',
  toEmail: 'demomvn@gmail.com,emailnaveenmv@gmail.com',

  whatsappNumber: '919876543210',
  contactNumber: '+91 98765 43210',
  contactTel: '+919876543210',

  address: 'Chennai, Tamil Nadu, India',
  city: 'Chennai',
  region: 'Tamil Nadu',
  coverageChennai: 'Chennai Central · South · North · OMR & ECR',
  coverageDistricts: 'Chengalpattu · Kanchipuram · Thiruvallur',
  coverage: 'Chennai Central, South, North, OMR & ECR, Chengalpattu, Kanchipuram and Thiruvallur',

  whatsappMessage: 'Hello TERVOONE, I would like to know more about property options.',
  websiteUrl: 'http://localhost:3000',
} as const;

export type SiteConfig = typeof SITE;
