# Forrestry website v2: sitemap
**Built on staging 2026-12-08** (www.forrestry.dev). Changes from this plan, per the owner's decisions: the overview page is `/how-it-works`, the CRM page is `/sales-platform` and is named "Forrestry OTM Sales Platform" (forrestry.ai wordmark + "OTM Sales Platform"), every brand and product name is drawn as its wordmark, the masterclass pages are retired (redirect to /), monthly billing only, and the 14-day refund stays. Live check: `docs/website-v2/sitev2.mjs`.

**Owner feedback 2026-12-08, applied:** U.S. English spelling and serial commas throughout; brand and product names are plain text in sentences, and wordmarks appear only where a name stands alone as a label (menu, footer, card headers, Explore links, page tops), with no "by forrestry.ai" line; Explore links keep the wordmark's natural colors; product pages use their own accent for the hero glow, buttons, eyebrows and links (FunnelStudio indigo, AudienceAnswered sky, BrandStory orange); How it works shows the forrestry.ai mark at the top. Old blog posts archived to `docs/blog-archive/` (to be rewritten with new images); the Learning Center is out of the menu, footer and sitemap until new articles exist.
Phase 1 is the launch set: everything a buyer needs to understand Forrestry, trust it and pay for it. Phase 2 adds pages that bring in search traffic and proof once the platform is live.

## Navigation
**Top bar (desktop):** the forrestry.ai mark | Products ▾ | Solutions ▾ | Pricing | Resources ▾ | About | *Sign in* | **Get started**

**Products ▾** (a two-column panel, like HubSpot's)

| Column | Item | Line under it |
|---|---|---|
| The platform | Forrestry overview | How it all works together |
| | Forrestry CRM | Contacts, email, forms, payments |
| Built in | FunnelStudio (wordmark, indigo) | Launch: offer, funnel, webinar, emails |
| | AudienceAnswered (wordmark, sky) | Authority: answers that earn trust |
| | BrandStory (wordmark, orange) | Website: your story, your domain |

The panel ends with this line: "Every product is included in every plan."

**Solutions ▾**

| Column | Items |
|---|---|
| By who you are | Coaches · Consultants · Vibe coders · Agencies |
| By launch (phase 2) | Webinar launch · 5-day challenge · Product launch · Free download · Evergreen webinar · After-purchase onboarding |

**Resources ▾**
- Learning Center
- Launch playbooks (phase 2)
- Help (phase 2)
- Community (when Skool is live)

**Buttons:**
- Sign in goes to `account.forrestry.ai`.
- Get started goes to the account app's sign-up, then plan choice (`SUBSCRIBE_URL`).
- Agency buttons go to /contact?topic=agency.

**Phone:** the same groups in a slide-out menu, with Get started fixed at the bottom of the screen.

**Footer:** four columns.

| Products | Solutions | Resources | Company |
|---|---|---|---|
| Forrestry overview, Forrestry CRM, FunnelStudio, AudienceAnswered, BrandStory, Pricing | Coaches, Consultants, Vibe coders, Agencies | Learning Center, Help, Status (phase 2) | About, Contact, Privacy, Terms, Acceptable Use |

Under the columns: "© 2026 Forrestry.ai", and the trademark line updated to name all three products.

## Phase 1 pages
| # | Page | Address | Purpose | Main call to action |
|---|---|---|---|---|
| 1 | Home | `/` | Who it's for, what it is, the sales loop, the products, price, founder | Get started |
| 2 | Forrestry overview | `/platform` | How the four parts connect, one plan, one Brand Kit, one voice | Get started |
| 3 | Forrestry CRM | `/crm` | Contacts, pipeline, Funnel Kits, email, forms, payments, Brand Kit | Get started |
| 4 | FunnelStudio | `/funnelstudio` | Offer to published funnel, webinar and slides, emails, ads | Get started |
| 5 | AudienceAnswered | `/audienceanswered` | Answer buyers' questions, in your voice, on your site | Get started |
| 6 | BrandStory | `/brandstory` | A story-led website on your own domain | Get started |
| 7 | For coaches | `/for/coaches` | Webinar and challenge selling for programs | Get started |
| 8 | For consultants | `/for/consultants` | Workshops, strategy sessions, articles before sales calls | Get started |
| 9 | For vibe coders | `/for/vibe-coders` | Launch and sell the app you built | Get started |
| 10 | For agencies | `/for/agencies` | Many client brands, one account | Talk to us |
| 11 | Pricing | `/pricing` | Plans, what's included, FAQ, comparison with a typical tool stack | Get started / Talk to us |
| 12 | About | `/about` | Founder story, why the honesty rules exist | Get started |
| 13 | Contact | `/contact` | Support, agency enquiries (a Forrestry CRM form) | Send |
| 14 | Learning Center | `/learning-center` (+ posts) | Articles, refreshed for the platform | Read / Get started |
| 15 | Privacy Policy | `/privacy` | Updated for the CRM, email and hosting | (none) |
| 16 | Terms of Service | `/terms` | Updated for subscriptions, brands, fair use | (none) |
| 17 | Acceptable Use Policy | `/acceptable-use` | What may be sent and hosted; reporting abuse | (none) |
| 18 | Not found | `/404` | Helpful links back | Home |

### Redirects (permanent, 301)
- `/funnel-studio` → `/funnelstudio`
- `/masterclass` and its sub-pages → `/` (or to your new webinar, decision 4)
- `/products` → `/platform`

## Phase 2 pages (after launch)
| Page | Address | Why |
|---|---|---|
| Launch playbooks (6) | `/playbooks/webinar-launch`, `/playbooks/5-day-challenge`, `/playbooks/product-launch`, `/playbooks/free-download`, `/playbooks/evergreen-webinar`, `/playbooks/onboarding` | Each matches a Funnel Kit template. Each shows the pages, emails, and timeline Forrestry sets up. These bring in strong search traffic ("how to run a 5-day challenge"). |
| Comparisons | `/compare/clickfunnels`, `/compare/kajabi`, `/compare/gohighlevel`, `/compare/hubspot` | Buyers search for these. Written honestly, including where the other tool is the better choice. Prices are checked on the day of publishing. |
| Customer stories | `/customers` | As soon as there is permission-backed proof. |
| Help center | `/help` | Setup guides (sending domain, Stripe, own domain). Cuts support email. |
| What's new | `/whats-new` | Shows the product is alive and improving. |
| Security and data | `/security` | Where data lives, who can see it, how deletion works. Agencies ask. |
| Partners / referrals | `/partners` | When you want affiliates. |

## Page template (every product and solution page)
The same order on every page, so the site feels like one system:
1. Hero: the product's role label (Launch / Authority / Website / Platform), headline, one sentence, Get started, a short product video.
2. The problem, in the buyer's words (three short cards).
3. How it works (three or four steps with real screens).
4. Feature detail (alternating image and text blocks).
5. "Works with the rest of Forrestry": a strip showing what flows in and out.
6. Honesty line ("Forrestry never invents...").
7. Price strip: "Included in every Forrestry plan, from $197/mo".
8. FAQ (four to six questions).
9. Final call to action.

## Search basics
- Each page gets its own title and description (given with the copy in `02_PAGE_COPY.md`).
- Structured data:
  - `Organization` on every page;
  - `SoftwareApplication` with `Offer` prices on Pricing and the product pages;
  - `FAQPage` where there is a FAQ;
  - `Article` on posts.
- An Open Graph image per page (1200×630; see the asset list).
- `sitemap.xml` and `robots.txt` (production only; staging stays noindex).
- `llms.txt`: a plain summary of Forrestry for AI assistants (cheap to add, increasingly read).
