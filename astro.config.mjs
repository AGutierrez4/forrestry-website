import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import vercel from '@astrojs/vercel'
import sitemap from '@astrojs/sitemap'
import mdx from '@astrojs/mdx'

export default defineConfig({
  site: 'https://www.forrestry.ai',
  output: 'static',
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
  },
})
