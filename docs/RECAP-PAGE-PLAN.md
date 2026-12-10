# Recap page plan (v2)

Status (2026-12-10): LIVE at surreyaisummit.vercel.app/recap (merged to main). Scholarships shown as worth $1,880 total (Aamir). Aamir shown as Co-Founder & Lead Organizer on this site.

Aamir's later calls (2026-12-09): minimal proof only. No winners section. Organizers: name + role only, no tasks, hours or cards. No case-study wording or stories. Team is 11. Addy = Aarav Dadwal, Mohammed = Muhammad Narejo, Josh has no last name, Aarin Saini.

The sections below are the v2 proposal; the built page is the trimmed version in `src/recap/` (numbers in `src/recap/data.js` and `Recap.jsx`).

## Decisions (from Aamir, 2026-12-09)
- New page at `/recap`, opened from a footer button. Bento grid layout, light theme (refs: orange bento, Givingli pastel bento, "Modern Minimal" soft white UI).
- Instagram post photos are OK to publish. No personal photos of execs. Execs are OK being named.
- Instagram post: https://www.instagram.com/p/DZ9drzyGya2/ . Show the photos ourselves (no embed) + Instagram logo link.
- Also fix the site's existing bugs.

## Theme
- Background warm off-white `#FAF8F3`; tiles in soft pastels (lilac, pink, sage, butter, peach, sky), one per tile, 28–32 px radius, soft long shadows, white inner cards like the refs.
- Type: a bold display face for big numbers and headings, clean sans for body. Big numbers, short labels, nothing tiny.
- Motion: tiles spring in on scroll; photos open in a lightbox. Respect reduced-motion.
- Mobile: bento collapses to 1–2 columns.

## Page layout (bento blocks, top to bottom)
1. **Hero bento**: group photo (2x2) · ~70 students · 14 schools · 81 registered · $650 Generation AI · "June 23, 2026 · Fleetwood Park Secondary".
2. **Prizes bento**: $200 / $140 / $100 · 2 Generation AI scholarships · 6 volunteer hours each · People's Choice.
3. **How the day ran**: timeline tile (check-in → 3 workshops → team formation + random brief → 2 h 15 build → science-fair judging → Dr. Ostafichuk keynote → top-3 demos → awards + group photo) with one Instagram photo per step.
4. **Winners bento**: 1st/2nd/3rd stage photos, team + what they built, People's Choice, scholarships. [ASK]
5. **The challenge**: 5 brief tiles (Hazelnut Café, BrightPath Tutoring, Fern & Foliage, Spice Route, Fade Theory), each a PDF download; rubric tile: 100 points, 4 Generation AI judges + Ms. Stusiak, organizers scored nothing.
6. **What students said** (survey, 45 responses, totals only): AI confidence 3.56 → 4.31 / 5 (28 rose, 16 same, 1 fell) as a before/after chart; ~half named the keynote as the best moment; exec team 4.22 / 5; check-in 4.36 / 5; catering "Great" 34 / 45; 28 of 45 heard about it from a friend. 3–4 anonymous quotes.
7. **Instagram reach** (90 days to Jun 28): 22,062 views · 4,227 accounts reached · 1,271 interactions · 549 profile visits · 64 link taps · +27 followers · reels 11K / posts 10K views. Top posts: 6.1K, 4.7K, recap 3.2K in 4 days, 2.6K. Funnel tile: 22,062 → 4,227 → 64 → 81 sign-ups → ~70 attended.
8. **Website reach** (Vercel, 30 days before the event): 313 visitors · 407 page views · 61% mobile · 94% Canada · top referrers Instagram 43, Microsoft Teams 14, Facebook 3.
9. **Gallery**: all 19 Instagram photos, lightbox, Instagram logo → the post.
10. **Team bento** (no photos; initials badges): name, school role, what they owned on the day, volunteer hours. Draft from the Master Day Plan role grid:
    - Aamir — Lead Organizer: setup, Generation AI host, prompting workshop, floor lead + clock, MC.
    - Yuvraj Bains (Panorama Ridge) — co-founder: school outreach, website-builder workshop, name tags, prizes + certificates.
    - Aaradhya Yeginwar (20 h) — co-host welcome, team sweep, run-sheet keeper, official pitch timer.
    - Zidaan Mohammed (15 h) — co-host welcome, chatbot workshop lead, content + recap story.
    - Charuka Gunasekara (20 h) — food owner: snack table, allergy labels, Costco fallback.
    - Azoz Elnabrees (15 h) — team pods, team sweep co-lead, judge-route runner.
    - Nilash Wijayagunasekara (12 h) — photographer: shot list, no-photo list, group photo.
    - Muhammad Narejo (10 h)? — check-in desk owner, attendance, door. [ASK: is "Mohammed" in the plan him?]
    - Aarav Dadwal (20 h)? — tech: projector, Wi-Fi, tech-triage desk, Discord, randomizer, judge tally. [ASK: is "Addy" him?]
    - Josh — team formation lead, door. [ASK full name, hours]
    - Aarin — greeter, runner. [ASK full name, hours]
    - 12th organizer? [ASK]
11. **Thanks**: Generation AI (4 judges/mentors, $650, 2 scholarships, keynote), Dr. Peter Ostafichuk, Fresh Street Market (food), Ms. Stusiak (sponsor teacher + judge), FPSS library + office staff, partner clubs (Panorama Ridge AI Club, North Surrey Coding Club, Earl Marriott CS Club).
12. **Next**: second edition with Generation AI; contact email + Instagram.

## Bugs found on the live site (audit 2026-12-09, desktop 1440 + mobile 390)
1. **Tab icon broken**: `index.html` points to `/favicon.svg`, which doesn't exist (404). Fix with a proper icon set (SVG + 32 px PNG + 180 px Apple icon) from the club logo.
2. **No share preview**: no `og:` / Twitter tags, so links pasted into Instagram/iMessage/Teams show no image or title.
3. **Mobile menu missing**: on phones the nav links disappear with no menu button.
4. **Site still says "Register"** six months after the event (hero, navbar, footer). Switch to "Registration closed" + "See the 2026 recap".
5. **Leftover files publicly served**: `oldfavicon.svg` (Vite logo), placeholders, `public/liquid glass template/` notes, unused `src/assets/react.svg`, `vite.svg`.
6. **GitHub repo homepage link** points to dead `aisummit-nine.vercel.app`.
7. Fixed already: lock file out of sync with package.json (cef9572).

## Rules
- Never publish: registration/check-in sheets, survey names/emails, bank transfer or gift-card screenshots, "70%" share claims, unattributed "first in Surrey".
- Repo is public: only put files in `public/` that are fine for anyone to see. Photos as ~1600 px WebP.
- Tech: `react-router-dom` + `vercel.json` rewrite so `/recap` works on refresh; lazy-load the recap page.

## Sources
College Applications `Main Projects/SYAIS/`: `SYAIS Case Study_f.md` (wins conflicts), `Proof/` (photos, analytics, survey CSV, certificates, day materials). Role grid: `Proof/SYAIS On Day Materials/Exec Material/SYAIS Complete Master Day Plan.pdf`, Part 2.
