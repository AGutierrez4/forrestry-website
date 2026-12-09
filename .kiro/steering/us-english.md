---
inclusion: always
---
# U.S. English only (owner rule, 2026-12-09; not negotiable)

Forrestry is a U.S. company (Ohio) selling to U.S. customers. British spelling anywhere a person can read it is a trust problem and is not tolerated, now or in the future. This covers screens, emails, error messages, AI instructions and AI-written content, website copy, docs, comments and commit messages.

Use American spelling and usage:

| Use | Never |
|---|---|
| color, favorite, behavior, honor | colour, favourite, behaviour, honour | <!-- us-english-ok: examples of what never to write -->
| center, meter, theater | centre, metre, theatre | <!-- us-english-ok: examples of what never to write -->
| organize, prioritize, customize, analyze | organise, prioritise, customise, analyse | <!-- us-english-ok: examples of what never to write -->
| canceled, canceling, labeled, traveled, modeling | cancelled, cancelling, labelled, travelled, modelling | <!-- us-english-ok: examples of what never to write -->
| enroll, enrollment, fulfill, installment | enrol, enrolment, fulfil, instalment | <!-- us-english-ok: examples of what never to write -->
| gray, program, catalog, license (noun), defense | grey, programme, catalogue, licence, defence | <!-- us-english-ok: examples of what never to write -->
| while, among, learned, judgment | whilst, amongst, learnt, judgement | <!-- us-english-ok: examples of what never to write -->

Also: serial (Oxford) commas in lists of three or more ("coaches, consultants, and vibe coders").

## How it is enforced
- `check-us-english.mjs` (shared from forrestry-platform `packages/brand/scripts/`) runs first in every app build (`--shipping`: code that ships), so a deploy with British spelling fails and lists each word and line. It also runs in each repo's tests (whole repo, docs included). Run it yourself with `npm run check:us-english`.
- Every AI text request carries the instruction "Write everything in U.S. English ..." (`US_ENGLISH`: CRM `server/services/ai.ts`; FunnelStudio, AudienceAnswered and BrandStory `backend/src/services/usEnglish.ts`, applied in the shared AI client wrapper). Keep it when adding a new AI call or client.
- The only exception: stored code values that customers never see (for example a database status `'cancelled'`). Screens must show the U.S. word ("Canceled"). A line that has to name such a value carries the marker `us-english-ok`.
