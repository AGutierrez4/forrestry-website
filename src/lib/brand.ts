/**
 * Forrestry brand marks for the website, from the brand kit (forrestry-platform packages/brand,
 * generated SuiteLockup.tsx). Owner rule: every brand or product name on screen is its wordmark,
 * in text too. splitBrand() finds the names in a sentence so B.astro can draw them.
 */
export type AppId = 'forrestry' | 'funnelstudio' | 'audienceanswered' | 'brandstory';
export const APPS: Record<AppId, { name: string; prefix: string; suffix: string; suffixWeight: number; accent: string; role: string; href: string; icon: { light: string; dark: string } }> = {
  forrestry: { name: 'Forrestry', prefix: 'forrestry', suffix: '.ai', suffixWeight: 700, accent: '#10B981', role: 'The platform', href: '/sales-platform',
    icon: { light: '<path d="M50 14L84 82H67L50 46L33 82H16L50 14Z" fill="#0F172A"/><rect x="44.5" y="54" width="11" height="28" fill="#10B981"/>', dark: '<path d="M50 14L84 82H67L50 46L33 82H16L50 14Z" fill="#FFFFFF"/><rect x="44.5" y="54" width="11" height="28" fill="#10B981"/>' } },
  funnelstudio: { name: 'FunnelStudio', prefix: 'funnel', suffix: 'studio', suffixWeight: 300, accent: '#6366F1', role: 'Launch', href: '/funnelstudio',
    icon: { light: '<path d="M16 18H33L50 54L67 18H84L50 86L16 18Z" fill="#0F172A"/><path d="M35 35L62 24" stroke="#6366F1" stroke-width="7.5" stroke-linecap="round"/><path d="M42 52L58 45" stroke="#6366F1" stroke-width="6" stroke-linecap="round" stroke-opacity="0.75"/>', dark: '<path d="M16 18H33L50 54L67 18H84L50 86L16 18Z" fill="#FFFFFF"/><path d="M35 35L62 24" stroke="#6366F1" stroke-width="7.5" stroke-linecap="round"/><path d="M42 52L58 45" stroke="#6366F1" stroke-width="6" stroke-linecap="round" stroke-opacity="0.75"/>' } },
  audienceanswered: { name: 'AudienceAnswered', prefix: 'audience', suffix: 'answered', suffixWeight: 300, accent: '#38BDF8', role: 'Authority', href: '/audienceanswered',
    icon: { light: '<path d="M50 14L86 84H70L50 44L30 84H14L50 14Z" fill="#0F172A"/><path d="M50 55L64 84H36L50 55Z" fill="#38BDF8"/>', dark: '<path d="M50 14L86 84H70L50 44L30 84H14L50 14Z" fill="#FFFFFF"/><path d="M50 55L64 84H36L50 55Z" fill="#38BDF8"/>' } },
  brandstory: { name: 'BrandStory', prefix: 'brand', suffix: 'story', suffixWeight: 300, accent: '#FB923C', role: 'Website', href: '/brandstory',
    icon: { light: '<path d="M22 18H40L72 50L40 82H22L54 50L22 18Z" fill="#0F172A"/><path d="M52 18H68L86 36L77 45L52 18Z" fill="#FB923C"/><path d="M52 82H68L86 64L77 55L52 82Z" fill="#FB923C"/>', dark: '<path d="M22 18H40L72 50L40 82H22L54 50L22 18Z" fill="#FFFFFF"/><path d="M52 18H68L86 36L77 45L52 18Z" fill="#FB923C"/><path d="M52 82H68L86 64L77 55L52 82Z" fill="#FB923C"/>' } },
};
const NAMES: [RegExp, AppId][] = [
  [/FunnelStudio|Funnel Studio/, 'funnelstudio'],
  [/AudienceAnswered|Audience Answered/, 'audienceanswered'],
  [/BrandStory|Brand Story/, 'brandstory'],
  [/forrestry\.ai|Forrestry\.ai|\bForrestry\b/, 'forrestry'],
];
const ANY = new RegExp(NAMES.map(([r]) => `(?:${r.source})`).join('|'), 'g');
export type Part = { text: string } | { app: AppId };
/** A sentence split into plain text and product names. **bold** is kept as text for B.astro. */
export function splitBrand(text: string): Part[] {
  const out: Part[] = [];
  let last = 0;
  for (const m of text.matchAll(ANY)) {
    const at = m.index ?? 0;
    if (at > last) out.push({ text: text.slice(last, at) });
    out.push({ app: NAMES.find(([r]) => new RegExp(`^(?:${r.source})$`).test(m[0]))![1] });
    last = at + m[0].length;
  }
  if (last < text.length) out.push({ text: text.slice(last) });
  return out;
}
/** Where buttons go. Staging builds point at the staging account app (PUBLIC_ACCOUNT_ORIGIN). */
export const ACCOUNT = (import.meta.env.PUBLIC_ACCOUNT_ORIGIN || 'https://account.forrestry.ai').replace(/\/$/, '');
export const SIGN_IN = `${ACCOUNT}/signin`;
export const GET_STARTED = `${ACCOUNT}/signup?return_to=${encodeURIComponent(`${ACCOUNT}/billing`)}`;
export const TALK = '/contact?topic=agency';
export const PRICES = { pro: 197, plus: 347 };
