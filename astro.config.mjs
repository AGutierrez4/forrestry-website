import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import vercel from '@astrojs/vercel'
import sitemap from '@astrojs/sitemap'
import mdx from '@astrojs/mdx'

export default defineConfig({
  site: 'https://www.forrestry.ai',
  output: 'static',
  trailingSlash: 'never',
  adapter: vercel(),
  integrations: [react(), sitemap({ filter: (page) => !page.includes('/404') && !page.includes('/contact/thanks') && !page.includes('/learning-center') }), mdx()],
  // v2 (2026-12): old addresses go to their new homes. The masterclass is retired (owner 2026-12-08).
  redirects: {
    '/funnel-studio': '/funnelstudio',
    '/products': '/how-it-works',
    '/platform': '/how-it-works',
    '/crm': '/sales-platform',
    '/masterclass': '/',
    '/masterclass/strategy': '/',
    '/masterclass/vip': '/',
    '/masterclass/confirmed': '/',
    '/learning-center': '/',
    '/learning-center/welcome-to-the-learning-center': '/',
    '/learning-center/best-ai-tools-for-funnel-content': '/funnelstudio',
    '/learning-center/copywriter-vs-ai-tool': '/funnelstudio',
    '/learning-center/funnel-studio-review-2026': '/funnelstudio',
    '/learning-center/how-much-does-it-cost-to-build-a-funnel': '/pricing',
    '/learning-center/why-is-my-funnel-not-converting': '/how-it-works',
  },
})
