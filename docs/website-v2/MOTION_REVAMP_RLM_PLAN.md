# Motion branch: story and loop revamp (owner approved 2026-12-16)

Branch `motion` of forrestry-website (preview only; staging and www.forrestry.dev untouched; revert = delete the branch).

## Decisions
- Hero tabs removed (e9eab2b). Hero stays the overview loop (a2-hero).
- Audience list (coaches, consultants, vibe coders, agencies) may be too narrow: owner's note only, no change yet.
- Home section = the customer's journey for a whole business (7 steps, one outcome each, no feature detail). How it works = mechanics of one launch (8 steps). They must not repeat each other.
- Home steps: 1 Start with the plan (platform launch plan) / 2 Shape your offer (Brain Dump, Funnel Profile) / 3 Build the funnel (pages, script, slides, emails) / 4 Give them a place to land (BrandStory site) / 5 Answer what they're asking (AudienceAnswered, drives demand to the funnel) / 6 Ensure they show up (reminders, replay) / 7 Get paid and follow up. Closing line on 7 returns to 5.
- How it works step 6 is retitled "Ensure they show up" (the platform does not host the live webinar).
- No loop may be a bare zoom. Each shows a real action or a guided pan with a stated purpose.
- FS Publish: real one-click publish on staging (temporary *.vercel.app page, no cost).
- AI image spend up to about $1 approved, billed to the demo workspace.

## Loop list (purpose of each)
| Loop | Shows |
|---|---|
| show-up sequence | "Registers for a webinar" then timed emails, top to bottom |
| get-paid | product with payment plan, then new order |
| follow-up | card dragged Attended -> Customer |
| aa-questions | type a question, pick Cost & price, Add; then Find questions in my CRM notes |
| launch-plan (How it works) | zoom on left end of the plan, pan right to the end |
| f2-event | zoom left phone, pan right to the second time zone |
| fs-blueprint | real blueprint scrolling, then existing transitions |
| fs-build | hook angle + Brand Kit selectors, then funnel pages (with images and play buttons) |
| funnel-pages | Funnel Stack with images / video thumbnails |
| publish-page | page 1 of the stack, finished and sellable, one-click publish to live |

## Order
1 story + copy, 2 captures, 3 loops, 4 wire in, 5 check (layout, Lighthouse 90+, reduced motion, no-JS), 6 report.

## Status 2026-12-16 (motion 6be35a9, preview https://forrestry-website-d8cie0z07-agutierrez4s-projects.vercel.app)
- Done: home journey (7 steps); How it works steps 2, 5, 6 (retitled Ensure they show up), 7, 8 and the launch plan pan; FunnelStudio steps 2, 3, 4 and the event time-zone pan; AudienceAnswered Questions. Loops built by docs/website-media/loop2.mjs from recordings by recMotion.mjs (Desktop/Website Media/recordings/2026-12-16_M_*). Earlier loops kept.
- Prerequisite built on FunnelStudio staging (22fd9be, 6428b7f, 66b5a7b): fill photo and video spots in Finish your funnel; platform migration 0023 (staging). Demo funnel filled through the app with Jordan's clips and photos.
- Speed: lazy tour posters, below-hero videos load and play in view, hero poster preloaded. Local Lighthouse: home 89-99, How it works 96, FunnelStudio 88-90, AudienceAnswered 99, BrandStory 94.
- Still zoom-only (not flagged by the owner yet): crm-kit (How it works step 3), aa-brand-voice, bs-interview, bs-directions.
- Demo data touched (kept): Omar Young moved to Customer; one AudienceAnswered question added; demo funnel republished.
