import { GET_STARTED, PRICES, TALK } from './brand'
export const PLANS = [
  { name: 'Pro', price: `$${PRICES.pro}`, per: '/mo', who: 'For a coach, consultant, or founder with one or a few businesses.', items: ['Up to 5 brands', '2 team members (you and one more)*', 'All four Forrestry products', 'Your own sending domain, website domain, and Stripe account', '14-day money-back guarantee'], cta: ['Get started', GET_STARTED], top: false },
  { name: 'Pro+', price: `$${PRICES.plus}`, per: '/mo', who: 'For operators and small agencies running more businesses.', items: ['Up to 10 brands', '5 team members*', 'Everything in Pro', 'Each brand with its own Brand Kit, domain, contacts, and Stripe', 'Priority support', 'A 1-on-1 onboarding call'], cta: ['Get started', GET_STARTED], top: true },
  { name: 'Agency', price: 'Custom', per: '', who: 'For agencies running many client brands.', items: ['More than 10 brands', 'Everything in Pro+', 'Team members and pricing to fit your client count'], cta: ['Talk to us', TALK], top: false },
] as const
export const INCLUDED = [
  { id: 'forrestry', label: 'OTM Sales Platform', items: ['Contacts and pipeline', 'Funnel Kits', 'One-time emails, sequences, and groups', 'Forms', 'Stripe checkout and payment plans', 'Brand Kit and Proof Library', 'Social Profiles'] },
  { id: 'funnelstudio', label: '', items: ['Brain Dump and Blueprint', '7 funnel types', 'Designed pages', 'Webinar script and slides', 'Emails, ads, and video scripts', 'Grading and Fix this', 'Hosting and your own domain'] },
  { id: 'audienceanswered', label: '', items: ['Brand & Voice', 'Question bank', 'Expert interview', 'Trust check', 'Posts, video scripts, and email', 'Planning calendar', 'Publish to your site'] },
  { id: 'brandstory', label: '', items: ['Guided interview', '6 design directions', 'Site Partner edits', 'Media library', 'Forms to your contacts', 'Blog and your own domain', 'Download your code'] },
] as const
