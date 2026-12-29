import nodemailer from 'nodemailer';
import { SITE } from '../config/site';
import type { LeadPayload } from './leads';

function requiredEnv(name: string) {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`${name} is not configured.`);
  }
  return value;
}

export async function sendLeadEmail(lead: LeadPayload) {
  const transporter = nodemailer.createTransport({
    host: requiredEnv('SMTP_HOST'),
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: requiredEnv('SMTP_USER'),
      pass: requiredEnv('SMTP_PASS'),
    },
  });

  const budget = lead.budget || 'Not specified';
  const submittedAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

  await transporter.sendMail({
    from: `"${SITE.brandName}" <${SITE.fromEmail}>`,
    to: SITE.toEmail,
    subject: `New ${SITE.brandName} enquiry from ${lead.name}`,
    text: [
      `New lead from the ${SITE.brandName} website`,
      '',
      `Name: ${lead.name}`,
      `Phone: ${lead.phone}`,
      `Place: ${lead.place}`,
      `Budget: ${budget}`,
      `Submitted: ${submittedAt}`,
    ].join('\n'),
    html: `
      <div style="font-family: Arial, sans-serif; color: #171717; line-height: 1.5;">
        <h2 style="margin: 0 0 12px;">New ${SITE.brandName} enquiry</h2>
        <p style="margin: 0 0 16px;">A visitor submitted the website form.</p>
        <table style="border-collapse: collapse; width: 100%; max-width: 480px;">
          <tr><td style="padding: 8px 0; color: #525252;">Name</td><td style="padding: 8px 0;"><strong>${escapeHtml(lead.name)}</strong></td></tr>
          <tr><td style="padding: 8px 0; color: #525252;">Phone</td><td style="padding: 8px 0;"><strong>${escapeHtml(lead.phone)}</strong></td></tr>
          <tr><td style="padding: 8px 0; color: #525252;">Place</td><td style="padding: 8px 0;"><strong>${escapeHtml(lead.place)}</strong></td></tr>
          <tr><td style="padding: 8px 0; color: #525252;">Budget</td><td style="padding: 8px 0;"><strong>${escapeHtml(budget)}</strong></td></tr>
          <tr><td style="padding: 8px 0; color: #525252;">Submitted</td><td style="padding: 8px 0;">${escapeHtml(submittedAt)}</td></tr>
        </table>
      </div>
    `,
  });
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
