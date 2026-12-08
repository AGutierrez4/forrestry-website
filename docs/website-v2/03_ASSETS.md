# Forrestry website v2: assets
For each spot on the site: what to show, the best format, and how to make it.

## General rules
- **Real product beats stock.** Every product visual should be a real screen from the app, using a clean demo business. Buyers trust what they can see working. No stock photos of people at laptops.
- **I can capture the screens for you.** I can set up a demo business on staging (for example "Northline Coaching", a fictional coach) and capture every product screen and short screen recording with the headless browser, at exact sizes and with no personal data. You'd then record only the parts that need you: your face, your voice, your story.
- **Short loops are video files, never GIFs.**
  - Format: MP4 (H.264) plus WebM, muted, looping, 8 to 15 seconds, 1600 px wide, under 3 MB each, with a still poster image.
  - A GIF of the same clip is 5 to 10 times larger and looks worse.
- **Longer videos with sound** (1 to 3 minutes) go on YouTube (unlisted is fine) or Mux, behind a click-to-play preview, so the page stays fast.
- **Images:** WebP (or AVIF), 2× size for sharp screens, under 300 KB each. Each image gets a written description for screen readers.
- **Diagrams:** SVG. They stay sharp at any size, are tiny, and can be animated lightly with CSS.
- **Colours:** Forrestry Emerald #10B981 for the platform, Funnel Indigo #6366F1, Audience Sky #38BDF8 and Brandstory Orange #FB923C for the products, core #0F172A. Product accents appear only on that product's parts.

## Site-wide
| ID | Asset | Format | Notes |
|---|---|---|---|
| G1 | Open Graph images, one per page (1200×630) | PNG | A template: the page headline, the forrestry.ai mark, and the product wordmark if it's a product page. I can make these as one SVG template and export them all. |
| G2 | Favicon set + Apple touch icon | PNG/SVG | Already in `packages/brand`. |
| G3 | Product wordmarks and lockups | SVG | From `@forrestry/brand` (SuiteLockup, SuiteWordmark). |

## Home
| ID | Spot | Best format | What it shows | Who makes it |
|---|---|---|---|---|
| A1 | "See how it works" | **Narrated video, 2 minutes**, click to play | You, on screen for 15 seconds ("I'm Andrew; here's what Forrestry does"), then a screen recording of one launch: Brain Dump → funnel → Send to CRM → published page → a sign-up arriving in Contacts → the pipeline moving. End on the launch plan. | You record the voice-over and face. I capture the screens, or you record them with Screen Studio, Tella or Loom. |
| A2 | Hero visual | **Muted loop, 12 seconds** inside a browser frame | Four screens cross-fading: CRM Home with the launch plan, a FunnelStudio page in a design direction, an AudienceAnswered article, a BrandStory site. | I can capture this. |
| A3 | The sales loop | **Infographic (SVG)**, lightly animated | Five steps in a circle (Be found, Earn trust, Fill the room, Make the offer, Get paid and follow up), each tagged with its product colour, and the CRM at the centre. On phones, a vertical list. | I can draw this as SVG; a designer could polish it. |
| A4 | One Brand Kit | **Muted loop, 10 seconds** | Change a colour in the Brand Kit, then the same colour appears on a funnel page, an email and the website. | I can capture this. |
| A5 | Founder | **Photo** (portrait, natural light, real setting) + **30-second video** for About | You, looking at the camera. The video tells the trucking-to-Forrestry story in your own words. | You. Your current `founder.webp` works for now. |
| A6 | Product cards | **Still screenshots** (one per product) | Each product's best screen: CRM pipeline; FunnelStudio page preview; AudienceAnswered article with trust check; BrandStory site. | I can capture these. |
| A7 | Who it's for | **Small illustrations or icons** | One per group. Simple line icons are enough (lucide is already in the site). | Already available. |

## Forrestry overview `/platform`
| ID | Spot | Best format | What it shows |
|---|---|---|---|
| P1 | Hero | **Animated diagram (SVG)** | Brain Dump and Brand Kit at the top, flowing into the three products, which feed the CRM. Lines light up in sequence. |
| P2 | A launch, start to finish | **Horizontal timeline graphic** (vertical on phones) | The 8 steps with a small real screenshot at each step. |
| P3 | Launch plan | **Screenshot** | The "Your launch plan" card with a few steps ticked. |
| P4 | Six Funnel Kits | **Card grid** with each template's colour | Built as page elements (no asset needed). |

## Forrestry CRM `/crm`
| ID | Spot | Best format | What it shows |
|---|---|---|---|
| C1 | 60-second tour | **Narrated video, 60 seconds** | Home → Contacts → a contact's history → Pipeline → a Funnel Kit → an automation → Payments. |
| C2 | Contacts | **Screenshot** | The contact list, plus one contact's timeline. |
| C3 | Pipeline | **Muted loop, 8 seconds** | A card moving from Registered to Attended to Customer on its own. |
| C4 | Funnel Kits | **Screenshot** | A Webinar launch kit with pages, emails, posts and the event. |
| C5 | Automations | **Screenshot** | The webinar automation with an if/then branch. |
| C6 | Payments | **Screenshot** | A product with a payment plan and an order bump at checkout. |

## FunnelStudio `/funnelstudio`
| ID | Spot | Best format | What it shows |
|---|---|---|---|
| F1 | Brain Dump | **Muted loop, 15 seconds** (or a narrated 60-second video) | The conversation, voice input lighting up, the Blueprint appearing. |
| F2 | How it works | **Four screenshots** in a strip | Brain Dump, Blueprint, "What are you building?" with the design picker, the Publish panel with a live address. |
| F3 | Seven funnels | **Carousel** (swipeable, 6 to 10 slides) | Real pages FunnelStudio made, in different design directions and funnel types, shown in a phone frame and a desktop frame. This is the single strongest proof the site can show. It also covers the skipped step 6.6 (sample funnels in each direction). |
| F4 | Edit without starting over | **Muted loop, 10 seconds** | "Change one part" → instruction → only that section changes → the version list. |
| F5 | Slides | **Image**, three slides fanned out | Slides from the webinar deck. |

## AudienceAnswered `/audienceanswered`
| ID | Spot | Best format | What it shows |
|---|---|---|---|
| Q1 | An article being made | **Muted loop, 15 seconds** | Pick a question, answer two interview questions, the article appears, the trust check passes. |
| Q2 | Five steps | **Infographic strip** (SVG + small screenshots) | Brand & Voice → Questions → Answer → Share → Publish. |
| Q3 | Share | **Carousel** | The same article as a LinkedIn post, an Instagram caption, an X post and a short-video script, shown as the real outputs. |
| Q4 | Publish to my website | **Screenshot pair** | The article page in AudienceAnswered and the live page on a BrandStory site. |

## BrandStory `/brandstory`
| ID | Spot | Best format | What it shows |
|---|---|---|---|
| B1 | A site being built | **Muted loop, 15 seconds** (sped up) | The interview, then the site appearing, then one Site Partner change. |
| B2 | Six directions | **Grid of six screenshots** (phone frames) | The same business in all six directions. This shows range, which is BrandStory's main selling point. |
| B3 | Site Partner | **Muted loop, 8 seconds** | "Make the hero about fleet owners" → the hero changes. |

## Solution pages
| ID | Spot | Best format | What it shows |
|---|---|---|---|
| S1 | Coaches | **Screenshot composite** | A 5-day challenge welcome page, plus the CRM pipeline full of registrants. |
| S2 | Consultants | **Screenshot composite** | An application funnel page, plus the AudienceAnswered library filtered by "Deciding" with "Copy link". |
| S3 | Vibe coders | **Screenshot composite** | A product-launch video page, a subscription product with a trial, and the onboarding email sequence. |
| S4 | Agencies | **Screenshot or simple graphic** | Several brands, each with its own colour and domain. (Needs the CRM brand switcher.) |

## Pricing
| ID | Spot | Best format | What it shows |
|---|---|---|---|
| R1 | The usual stack | **Simple graphic** | Six labelled tool boxes with tangled lines, next to the one Forrestry box. No competitor names or prices on this page. |

## Priority order (if you make them over time)
1. **A1**, the 2-minute "See how it works" video. It sells harder than anything else on the site.
2. **F3**, the funnel carousel. Real output is the proof.
3. **A5**, the founder photo and video.
4. **A2, A3, P1**, the hero loop and the two diagrams. (I can do these.)
5. Everything else. I can capture the product screens in one pass from a demo business on staging.
