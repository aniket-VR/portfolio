import type { SiteConfig } from '../types'

/**
 * ───────────────────────────────────────────────────────────
 *  Personal information — edit this file to make the site yours.
 *
 *  Empty strings are intentional placeholders: any link or
 *  contact method left as '' is hidden in production builds
 *  (and shown as a dashed "configure" hint during `npm run dev`).
 *  Never put fake numbers or URLs here.
 * ───────────────────────────────────────────────────────────
 */
export const site: SiteConfig = {
  name: 'Aniket Rohokale',
  initials: 'AR',
  role: 'Independent Software Developer',
  description:
    'Independent full-stack developer building websites, mobile applications, SaaS products and custom business software.',
  available: true,

  email: '', // e.g. 'hello@yourdomain.com'
  whatsapp: '', // e.g. '919876543210' (country code + number, digits only)
  whatsappMessage: "Hi! I came across your portfolio and I'd like to discuss a project.",
  phone: '', // e.g. '+91 98765 43210'

  socials: {
    linkedin: '', // e.g. 'https://www.linkedin.com/in/your-handle'
    github: '', // e.g. 'https://github.com/your-handle'
    instagram: '', // e.g. 'https://www.instagram.com/your-handle'
  },
}

export const whatsappUrl = site.whatsapp
  ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`
  : ''

export const mailtoUrl = site.email ? `mailto:${site.email}` : ''
