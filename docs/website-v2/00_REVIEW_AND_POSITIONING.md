# Forrestry website v2: review and positioning
Prepared 2026-12-08. Staging: https://www.forrestry.dev (branch `staging`, behind your Vercel login, never indexed). Production (www.forrestry.ai, branch `main`) is unchanged.

Files in this folder:
- `00_REVIEW_AND_POSITIONING.md` (this file): what the current site gets wrong, the new positioning, and the decisions I need from you.
- `01_SITEMAP.md`: every page, its address, the navigation, and what launches first.
- `02_PAGE_COPY.md`: the words for every launch page.
- `03_ASSETS.md`: the image, video and graphic each section needs, and how to make it.

## 1. Review of the current site

### Messaging
1. **The site sells FunnelStudio, not Forrestry.** Every call to action reads "Get Access to Funnel Studio". The page titles, the pricing page and the FAQ are all about FunnelStudio. Forrestry shows up only as the logo.
2. **AudienceAnswered and BrandStory are marked "Coming Soon".** Both are built, and so is the CRM, which the site never mentions. The CRM is the part that turns Forrestry from a set of writing tools into a sales platform, so it should be the center of the site.
3. **The price is wrong.** The site says $97/mo. The plan is $197/mo (Pro, 5 brands), $347/mo (Pro+, 10 brands) and Agency (talk to us), with every app included.
4. **The audience is "entrepreneurs".** That is too broad to feel written for anyone. Your new line names three groups: coaches, consultants, and vibe coders.
5. **The hero has no "who" and no "what".** "Stop guessing. Start launching." could belong to any tool. A visitor can't tell in five seconds what Forrestry is or whether it's for them.
6. **Some claims need checking or removing:**
   - "14-day money-back guarantee": is this still your policy under the new billing? (Decision 2.)
   - "Join a community of Forresters": there is no community yet (Skool comes later).
   - "Trained on frameworks from Brunson, Hormozi, Miller, Sheridan": naming other people's brands in sales copy invites trademark trouble and suggests an endorsement. Describe the methods instead (webinar structure, value stacks, story-led websites, answering buyers' questions).
   - "Idea to live funnel in under 48 hours" and "In 15 minutes": keep only the times you can stand behind. I suggest "a funnel ready to publish the same day".
   - "4-page HTML funnel stack (squeeze, sales, order, thank you)": out of date. FunnelStudio now builds seven funnel types, designs the pages, and hosts them.
7. **The founder story is good.** It is the strongest section on the site. It should stay, shorter on the homepage and in full on About.

### Technical
1. **Most of the words are invisible to search engines and AI search.** Fetched without JavaScript, the homepage shows only the founder story. Everything else is drawn in the browser (React islands with `client:visible`). Google renders JavaScript slowly and partly; ChatGPT, Perplexity and most link previews don't render it at all. In v2, every word is plain HTML, and JavaScript is used only for small interactions (menu, video play, FAQ open and close).
2. **Broken and outdated links:**
   - "Sign In" goes to FunnelStudio.
   - The buy buttons go to the old FunnelStudio Stripe Payment Link (planned for retirement with billing).
   - Two links go to `app.forrestry.ai/register`, which doesn't exist.
   - The masterclass pages are for April 21, 2026, which has passed.
3. **Empty bands and a stray menu bar.** In a full-page capture, several sections stayed blank (fade-in animations that never fired) and a second menu bar appeared above the footer. Visitors on slow phones may see the same. v2 drops scroll-triggered fade-ins for body content.
4. **The Vercel project is set to the "Vite" framework, but the site is Astro.** It builds today, but I'll set it to Astro on the staging branch first.
5. **Product names are inconsistent.** The site uses "Funnel Studio" (two words), "Answer Your Audience" and "audienceanswered". v2 uses FunnelStudio, AudienceAnswered, and BrandStory in text, and the brand-kit wordmarks wherever a product is shown.

## 2. Positioning

### The idea in one line
**Forrestry is the one-to-many sales platform for coaches, consultants, and vibe coders.**

"One-to-many" means selling to a room instead of one call at a time: a webinar, a 5-day challenge, a product launch, a free download that leads to an offer. Forrestry covers that whole motion:
- getting found;
- earning trust;
- filling the room;
- making the offer;
- taking payment;
- following up with every person.

### The HubSpot model, applied
HubSpot sells one platform (its Smart CRM) with hubs on top (Marketing, Sales, Service, Content). Each hub is a product with its own page, but the buyer understands they are buying HubSpot. Forrestry maps onto this cleanly:

| HubSpot | Forrestry | Role on the site | What it does for the buyer |
|---|---|---|---|
| Smart CRM (the base) | **Forrestry CRM** | The platform | Contacts, pipeline, forms, email, payments, Funnel Kits, Brand Kit. Where every lead lands and every sale happens. |
| Marketing Hub | **FunnelStudio** | Launch | The offer, the funnel pages, the webinar and slides, the emails and the ads, from one Brain Dump. Publishes the pages. |
| Content Hub | **AudienceAnswered** | Authority | Articles and posts that answer the questions buyers ask before they buy, in the owner's voice, published to their site. |
| CMS / website | **BrandStory** | Website | A story-led website with the business's own domain, forms into the CRM, and a blog fed by AudienceAnswered. |

The main difference from HubSpot is a selling point: **HubSpot sells each hub separately and prices by seat and contact count. Forrestry is one subscription with everything included.** Plans differ only by how many businesses (brands) you run. Say this plainly and often.

### Brand and product hierarchy
- **Forrestry is the brand and the service.** Every page title, button and price says Forrestry. A visitor buys Forrestry.
- **FunnelStudio, AudienceAnswered, and BrandStory are products inside Forrestry.** Each gets the "by forrestry.ai" lockup, its own accent color, and its own page. They are never sold alone.
- **The CRM is named "Forrestry CRM" in text.** Following your rule, the mark itself is always the plain forrestry.ai wordmark, with no "CRM" after it. (Decision 6.)

### The sales loop (the site's main diagram)
Five steps that every page can point back to:
1. **Be found:** AudienceAnswered articles and posts answer real questions. BrandStory gives them a home.
2. **Earn trust:** a website and articles in your voice, with only real proof.
3. **Fill the room:** FunnelStudio pages and a Forrestry form put every sign-up in the CRM.
4. **Make the offer:** the webinar, challenge, or launch, with emails that send themselves.
5. **Get paid and follow up:** checkout through your own Stripe, payment plans, and automations that follow up with whoever didn't buy yet.

### Who it's for, and the job each group hires Forrestry for
- **Coaches:** fill a webinar or 5-day challenge and sell a program or group coaching without a tech team.
- **Consultants:** turn expertise into a workshop or strategy-session funnel, and send the right article before every sales call. AudienceAnswered's sales stages already support this.
- **Vibe coders** (people building software or apps with AI tools): launch the product with a product-launch or free-download funnel, a site, onboarding emails, and subscription billing. (Decision 7: confirm this is who you mean.)
- **Agencies:** run all of the above for many clients from one account. Pro+ covers 10 brands; Agency is custom.

### Proof and honesty rules for the site
The apps refuse to invent proof, and the site should hold itself to the same rule:
- no customer counts, ratings or results that you can't show;
- no testimonials without written permission;
- no "as seen in".

The honesty itself is a selling point: "Forrestry never invents a testimonial or a statistic" is a claim almost no AI tool can make. The site also follows the They Ask, You Answer approach that AudienceAnswered is built on, so it publishes:
- prices;
- who Forrestry is not for;
- honest comparisons;
- what happens when you cancel.

### Copy rules (from the site's own `COPY_STYLE_RULES.md`, kept)
- No em dashes in visible copy.
- No "It's not X, it's Y" framing.
- No inflated value comparisons.
- Short, direct sentences, written to "you".

## 3. Product gap found during this review (before launch)
**The CRM only works with the first brand in an account.** Plans are sold by brand count (5, 10, agency), and BrandStory and AudienceAnswered already create a new brand for each new business. But the CRM screens always open the first brand, and there is no way to add a brand or switch between brands. The CRM's server is already organized per brand, so the fix is in the screens:
- a brand switcher in the sidebar;
- "Add a brand", within the plan limit;
- remembering the last brand used.

I recommend building this before the production release, because the Pro plan promises 5 brands. This is CRM work, not website work, and I'll start it when you say so.

## 4. Decisions I need from you
1. **Price on the site.** Show $197 / $347 / Agency now? The new site should go live together with billing (the production release), because it sells the whole platform. Until then, production keeps the current site. I recommend going live with the release.
2. **Guarantee and trial.** Keep the 14-day refund, offer a free trial, or neither? The pricing page and every call to action depend on this. (Stripe supports both.)
3. **Annual billing.** Offer a yearly price (for example two months free)? Not built in billing yet.
4. **The masterclass pages.** My recommendation: retire the old ones, then run Forrestry's own webinar funnel built with FunnelStudio, hosted by Forrestry, with sign-ups in your Forrestry CRM. The best demo is a funnel the product built. (Note: those funnel pages are hosted on Vercel, never on forrestry.ai, so the site would link out to them.)
5. **Real proof.** Can you ask your current customers for a quote or a short video, with written permission? Without them, the site leans on the founder story, the live product and the honesty promise. That still works for a first release.
6. **Naming the CRM in text.** Is "Forrestry CRM" right, or do you prefer "the Forrestry platform"?
7. **"Vibe coders".** Confirm: people who build apps and software with AI tools and need to sell them?
8. **Community.** Leave it off until Skool is live, or show "Community (coming soon)" in the menu?
9. **Email sending limits.** Is there a fair-use number for emails per month per plan that the pricing page should state?
10. **Support promise.** Email only (support@forrestry.ai)? What reply time can you promise?
11. **Existing blog posts.** Four of the six are about FunnelStudio at $97. I'll update them to the platform and the new price unless you'd rather retire some.
12. **Legal pages.** The Privacy Policy and Terms predate the CRM (which stores your customers' contacts and sends email for them) and page hosting. They need updating, plus an Acceptable Use Policy. I can draft them in plain English, but they should be reviewed by a lawyer before launch.
