# Forrestry.ai Brand Kit

**Parent Brand**: forrestry.ai  
**Products**: Funnel Studio, audienceanswered, brandstory  
**Last Updated**: May 16, 2026

---

## Brand Identity

### Brand Essence

**forrestry.ai** is the entrepreneurial growth ecosystem. It connects strategy, funnels, and content into one platform so entrepreneurs can stop juggling disconnected tools and start building with clarity.

**Funnel Studio** is the flagship product: an AI-native funnel execution system that turns one strategic conversation into a launch-ready funnel ecosystem.

### Brand Personality
- Clear and direct
- Confident but not arrogant
- Solutions-oriented
- Warm and approachable
- Built by a founder, for founders

### Design Philosophy

Dark-mode-first, premium SaaS aesthetic. Deep backgrounds with clear section contrast, emerald green as the primary accent, and generous spacing that gives content room to breathe. The visual language prioritizes readability, trust, and professional confidence.

---

## Product Wordmarks

All product names use styled text wordmarks (Inter font, no images). The pattern is: first word in `font-black text-white`, second word in `font-light` with the product's accent color. All lowercase, no spaces unless noted.

### forrestry.ai (Parent Brand)
```html
<span class="font-black text-white">forrestry</span><span class="font-light text-green">.ai</span>
```
- **forrestry** — bold white
- **.ai** — light emerald green (`#10B981`)

### funnelstudio (Flagship Product)
```html
<span class="font-black text-white">funnel</span><span class="font-light text-[#818cf8]">studio</span>
```
- **funnel** — bold white
- **studio** — light purple/indigo (`#818cf8`)

### audienceanswered (Authority Engine)
```html
<span class="font-black text-white">audience</span><span class="font-light text-[#38bdf8]">answered</span>
```
- **audience** — bold white
- **answered** — light blue (`#38bdf8`)

### brandstory (Identity Engine)
```html
<span class="font-black text-white">brand</span><span class="font-light text-[#fb923c]">story</span>
```
- **brand** — bold white
- **story** — light orange (`#fb923c`)

### Logo Image
- **File**: `public/logo.png` (also `public/logo.webp`)
- Used in: Navbar across all pages
- Height: 32–36px

---

## Color System

### Primary Brand Color: Emerald Green

```
Main Green (Primary):
  Hex: #10B981
  Token: --color-green
  Use: Primary accent, CTA buttons, links, highlights, eyebrow labels

Bright Green (Gradient):
  Hex: #34D399
  Token: --color-green-bright
  Use: Gradient endpoints, hover states
```

### Product Accent Colors

```
Funnel Studio Purple:
  Hex: #818cf8
  Use: funnelstudio wordmark, product page accents, video borders

audienceanswered Blue:
  Hex: #38bdf8
  Use: audienceanswered wordmark, card accents

brandstory Orange:
  Hex: #fb923c
  Use: brandstory wordmark, card accents
```

### Dark Mode Backgrounds (Current Site)

```
Primary Background:
  Hex: #09090B
  Token: --color-bg
  Use: Body background, primary sections (hero, pricing, cost comparison)

Alternating Section Background:
  Hex: #111318
  Token: --color-bg-alt / --color-bg-section-b
  Use: Every other section to create visual rhythm

Card Background:
  Hex: #161B22
  Token: --color-card-bg / --color-bg-elevated
  Use: Cards, elevated surfaces, video containers

Card Border:
  Hex: #2A2F38
  Token: --color-card-border
  Use: Card borders, dividers

Footer Background:
  Hex: #050505
  Token: --color-bg-footer
  Use: Site footer
```

### Text Colors

```
Primary Text:
  Hex: #FFFFFF
  Token: --color-text
  Use: Headings, bold text, primary content

Muted Text:
  Hex: #A1A1AA
  Token: --color-muted
  Use: Body text, descriptions, secondary content

Subtle Text:
  Opacity: text-white/50 or text-white/60
  Use: Card descriptions, supporting copy
```

### Section Dividers

```
Divider Line:
  Value: 1px solid rgba(255, 255, 255, 0.04)
  Class: section-divider-top
  Use: Subtle top border on alternating sections for soft transitions
```

---

## Typography

### Font Family

**Primary Font**: Inter  
**Fallback**: system-ui, -apple-system, sans-serif  
**Source**: Google Fonts

### Current Font Scale (Homepage)

```
Hero Headline:
  Size: clamp(2.5rem, 5.5vw, 4.25rem)
  Weight: 800 (extrabold)
  Line Height: 1.08
  Tracking: tight

Section Headings:
  Size: clamp(2rem, 4.5vw, 3.25rem)
  Weight: 800 (extrabold)
  Tracking: tight

Step/Card Titles:
  Size: text-2xl sm:text-3xl (1.5rem / 1.875rem)
  Weight: 800 (extrabold)

Card Titles (Small):
  Size: text-lg (1.125rem)
  Weight: 700 (bold)

Body Text (Sections):
  Size: text-lg sm:text-xl (1.125rem / 1.25rem)
  Weight: 400 (regular)
  Line Height: relaxed

Card Body Text:
  Size: text-base (1rem)
  Weight: 400 (regular)
  Line Height: relaxed

Eyebrow Labels:
  Size: 11px
  Weight: 600 (semibold)
  Letter Spacing: 0.15em
  Transform: uppercase
  Color: emerald green
```

---

## Spacing System

### Section Padding (Vertical)

```
Desktop: py-36 (144px)
Mobile: py-24 (96px)
Pattern: py-24 sm:py-36
```

### Card Padding

```
Standard Cards: p-8 (32px)
Pricing Cards: p-8 md:p-10 (32px / 40px)
CTA Cards: p-12 sm:p-20 (48px / 80px)
```

### Section Max Width

```
Content: max-w-[1200px]
Narrow (pricing, text): max-w-[480px] to max-w-[960px]
```

---

## Component Patterns

### CTA Buttons (Primary)

**Homepage/Blog CTA (Green Gradient Card):**
```
Container: rounded-2xl bg-gradient-to-br from-[#059669] via-[#047857] to-[#065F46]
Button: rounded-full bg-white text-[#047857] font-bold
Arrow: inline SVG, 16x16
```

**Product Page CTA (Purple):**
```
Button: rounded-xl bg-[#818cf8] text-white font-bold
Shadow: 0_0_40px_rgba(129,140,248,0.2)
```

### Video Containers

**Homepage (Emerald accent):**
```
Container: rounded-xl border border-[rgba(16,185,129,0.2)] border-t-2 border-t-green
Shadow: 0_16px_48px_rgba(0,0,0,0.4)
Background: bg-card-bg
```

**Product Page (Purple accent):**
```
Container: rounded-xl border border-[rgba(129,140,248,0.2)] border-t-2 border-t-[#818cf8]
Shadow: 0_24px_64px_rgba(0,0,0,0.4)
```

### Cards

**Standard Card:**
```
Background: bg-card-bg (#161B22)
Border: border-card-border (#2A2F38)
Radius: rounded-xl
Padding: p-8
Hover: hover:border-white/[0.12]
```

**Product-Branded Card (e.g., Funnel Studio in Ecosystem):**
```
Background: bg-card-bg
Border: border-[#818cf8]/30 (uses product accent color)
Shadow: 0_0_40px_rgba(accent,0.06)
```

---

## Section Contrast Pattern

The site uses an alternating background pattern to create clear visual separation between sections:

```
Section 1 (Hero):        #09090B (primary dark)
Section 2 (Pain):        #111318 (lighter) + section-divider-top
Section 3 (Ecosystem):   #09090B with green tint overlay
Section 4 (Workflow):    #111318 (lighter) + section-divider-top
Section 5 (Journey):     #09090B (primary dark) + section-divider-top
Section 6 (Founder):     #111318 (lighter) + section-divider-top
Section 7 (Pricing):     #09090B (primary dark) + section-divider-top
Section 8 (Final CTA):   #111318 (lighter) + section-divider-top
```

---

## Voice & Tone

### Rules (Enforced)
- No em dashes in user-facing copy. Use commas, periods, colons, semicolons, or parentheses
- No "it's not X, it's Y" contrast framing. State the point directly
- No value bloat (don't compare $97/mo to $25,000 in services)
- No exclamation points in body copy
- Clear, direct, short sentences
- Active voice
- "You" and "your" focused
- Confident but not arrogant

### Pricing Language
- Always show as **$97/mo** (not $97, not "one-time")
- "Cancel anytime" (not "no contracts")
- Stripe checkout link: `https://buy.stripe.com/fZu28s3GX5zZaUk3HwfrW02`

---

## File Structure (Current)

```
public/
├── logo.png                 # Primary logo (used in navbar)
├── logo.webp                # WebP version
├── favicon.webp             # Favicon
├── founder.webp             # Founder photo
├── Brain_Dump.mp4           # Product demo videos
├── Strategic_Blueprint.mp4
├── Funnel_Stack.mp4
├── Webinar_Builder.mp4
├── 60_Sec_Webinar.mp4
├── Social_Ads.mp4
├── Email_Writer.mp4
└── [blog hero images]

src/styles/globals.css       # All CSS tokens and theme variables
src/components/homepage/constants.ts  # Shared constants (Stripe URL, etc.)
```

---

## Quick Reference

```
Primary Accent:       #10B981 (Emerald Green)
Bright Accent:        #34D399 (Gradient Green)
Product Purple:       #818cf8 (Funnel Studio)
Product Blue:         #38bdf8 (audienceanswered)
Product Orange:       #fb923c (brandstory)

Primary BG:           #09090B
Alt Section BG:       #111318
Card BG:              #161B22
Card Border:          #2A2F38

Font:                 Inter
Hero Size:            clamp(2.5rem, 5.5vw, 4.25rem)
Section Heading:      clamp(2rem, 4.5vw, 3.25rem)
Body Text:            text-lg sm:text-xl
Section Padding:      py-24 sm:py-36

Pricing:              $97/mo
Stripe Link:          https://buy.stripe.com/fZu28s3GX5zZaUk3HwfrW02
App URL:              https://app.funnelstudio.forrestry.ai
```

---

## Version History

| Date | Change | Reason |
|------|--------|--------|
| Feb 4, 2026 | Initial brand kit | Project creation |
| Feb 27, 2026 | Design system refresh | Align with premium SaaS standards |
| May 16, 2026 | Full rewrite | Reflect current site: new colors, wordmarks, spacing, contrast system, pricing |

---

*Brand Kit maintained by Andrew Gutierrez, Founder*
