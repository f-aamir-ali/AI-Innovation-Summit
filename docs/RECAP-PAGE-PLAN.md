# Recap ("proof") page plan

Status (2026-12-09): plan only, waiting on Aamir's answers (bottom). Nothing built yet.

## What it is
A second page on the same site, `surreyaisummit.vercel.app/recap`, opened from a new button in the footer. Different theme from the dark navy glass home page. Shows that the June 23, 2026 summit happened and how it went.

## Sources (all in College Applications `Main Projects/SYAIS/`)
- `SYAIS Case Study_f.md` wins every conflict; numbers per `_Workspace/FACTS.md`.
- `Proof/Instagram Post/` 19 photos + `summit-group.jpg`
- `Proof/Analytics/` Instagram + Vercel screenshots
- `Proof/Form Results/` survey CSV (45 responses): aggregates only, never names/emails
- `Proof/SYAIS On Day Materials/` 5 business briefs, judging rubric, day plan
- `Proof/Certifiactes/` 7 organizer names + certificate design
- `Proof/Fresh Street School Letter.pdf`

## Sections (top to bottom)
1. Hero: group photo full width, "June 23, 2026 · Fleetwood Park Secondary".
2. Numbers: ~70 students · 14 schools · 81 registered · $650 from Generation AI · 2 scholarships · $440 in prizes · 3 workshops · 6 volunteer hours each.
3. How the day ran: check-in → 3 workshops (ChatGPT, Bolt, Chatbase) → teams get a random business brief → ~3 h build → pitches → keynote → awards. One photo per step.
4. Gallery: all Instagram photos, lightbox, "View the post on Instagram" link.
5. Winners: 1st/2nd/3rd stage photos, team names + what they built, People's Choice, scholarships.
6. The challenge: the 5 business briefs as downloadable PDFs + the 100-point rubric. Judged by 4 Generation AI judges + Ms. Stusiak; organizers scored nothing.
7. What students said (survey, n=45): AI confidence 3.56 → 4.31 out of 5 (28 went up); about half named Dr. Ostafichuk's talk as the best moment; exec team 4.22/5; catering "Great" 34/45. Plus 3–4 anonymous quotes.
8. Reach: Instagram 22,062 views → 4,227 reached → 64 link taps → 81 sign-ups; 5 reels ~13,500 views; site 313 visitors / 407 views in 30 days. Screenshots as receipts.
9. Team: Aamir (Lead Organizer), Yuvraj Bains (co-founder, Panorama Ridge: school outreach + Bolt workshop), and the organizers: Aaradhya Yeginwar, Aarav Dadwal, Azoz Elnabrees, Charuka Gunasekara, Muhammad Narejo, Nilash Wijayagunasekara, Zidaan Mohammed. Roles [ASK].
10. Thanks: Generation AI, Dr. Peter Ostafichuk, Fresh Street Market, Ms. Stusiak, FPSS library/admin.
11. Next: second edition with Generation AI; contact email.

## Rules
- Never publish: registration/check-in sheets, survey names/emails, bank transfer or gift-card screenshots (summarize instead), "70%" share claims, unattributed "first in Surrey".
- Repo is public: only put files in `public/` that are fine for anyone to see. Compress photos (~1600 px, WebP).
- Tech: `react-router-dom` + `vercel.json` rewrite so `/recap` loads on refresh; lazy-load the page so the home page stays fast.
