# KarayaPak — House Rent & Advance Checker (UX Concept)

**Rs 60,000 rent. Rs 247,000 to move in.**

January moves and new-year rent hikes in Pakistan: a house advertised at Rs 60,000/month can need about Rs 247,000 before the keys — advance, security, dealer fee and stamp paper — and tenants often never separate refundable security from consumed advance, never learn that Punjab law requires a written agreement presented to the Rent Registrar, and sign an increase clause without knowing Punjab has no fixed % cap. KarayaPak is a UX concept that checks the move-in cost, plans 5 years of increases, shows dated facts, and names the 8 traps.

- **Live demo:** https://abbasmomand98-jpg.github.io/karayapak-house-rent-advance-checker/
- **Code:** https://github.com/abbasmomand98-jpg/karayapak-house-rent-advance-checker
- **Full case study:** BEHANCE_URL_PLACEHOLDER

## The four tabs

- **Checker** — rent + advance months + security months + dealer months + stamp → total before keys, months of rent, refundable vs consumed, and the three routes. Sample: Sana Tariq, 29, Johar Town, Lahore, rent Rs 60,000 — advance Rs 60,000 + security Rs 120,000 (2 months) + dealer Rs 60,000 + stamp Rs 7,000 = Rs 247,000 (4.12 months of rent). Direct owner Rs 187,000 (saves Rs 60,000); negotiated 1 month security + half dealer Rs 157,000 (saves Rs 90,000). Refundable Rs 120,000; consumed Rs 127,000.
- **Planner** — rent + yearly increase % → 5 years of monthly/annual rent, total, 5% vs 10% comparison, negotiate routes and the tribunal fine. Sample Rs 60,000 at 10%/yr: Rs 66,000 / 72,600 / 79,860 / 87,846 by years 2–5, year 1 rent Rs 720,000, 5-year total Rs 4,395,672. At 5%/yr year 5 is Rs 72,930/month. Punjab has no fixed % cap (a Sindh 10% cap is reported) — the agreement controls; about 10% yearly is common.
- **Guide** — dated fact cards: Lahore advance + security norms (1 month + 1–3 months; budget 2–4 months before keys), dealer commonly 1 month (some half + half), 11-month renewable agreement common, Punjab Rented Premises Act 2009 written agreement + Rent Registrar, stamp paper Punjab since Oct 2026 Rs 3,000–25,000 by annual rent, police tenant registration within 15 days free in Lahore, non-conforming tenancy fine (tenant 5% of annual rent = Rs 36,000 at Rs 60,000 rent; landlord 10%), Lahore asking rents Nov 2026 Rs 35,000–450,000 (listings, not verified). Worked examples include Bilal, Rawalpindi, rent Rs 35,000 → Rs 90,500 (SAMPLE stamp Rs 3,000, minimum band).
- **Spotter** — the 8 traps (security/advance mixed up, verbal deal, blank increase %, full dealer fee with no receipt, wrong stamp band, missed police registration, no exit record, tribunal surprise), a true/false quiz, and a before-you-sign checklist.

## How it works

Pure HTML, CSS and JavaScript — no frameworks, no build step. Open `index.html` and it runs.

- `data.js` — all canonical data in one place: dated facts and guides, the 8 traps, quiz, checklist and worked examples, each labelled with its date or source. The demo's "today" is pinned to 2026-12-30 so the sample story stays stable.
- `logic.js` — pure, DOM-free functions: `moveIn` (advance/security/dealer/stamp split, total, months of rent, refundable vs consumed), `routes` (dealer / direct / negotiated with savings), `increasePlan` (yearly compounding over 5 years), `tribunalFine` (5% tenant / 10% landlord of annual rent), `scoreQuiz`, `progress`. Because the logic never touches the page, it is unit-tested directly in Node (`node test.js`).
- `app.js` — thin wiring: reads the inputs, calls the logic, renders rows. A fake-DOM smoke test (`node dom-smoke.js`) exercises tabs, inputs, quiz, checklist and reset without a browser.
- `style.css` — one stylesheet, brick `#9A3412` on warm paper `#FFF7ED`, amber `#F59E0B` secondary, dark outro `#431407`.

The maths is deliberately plain and shown on screen: move-in total is always advance + security + dealer + stamp, refundable is always the security, and each year's rent is last year's rent times (1 + increase %). Rounding: money to whole rupees, months of rent to 2 decimals, computed from exact values.

## What you can learn from this project

- **Separate data, logic and wiring.** Dated facts live in `data.js`, arithmetic in `logic.js`, DOM code in `app.js`. When stamp bands change, only the data file changes.
- **Split refundable from consumed.** The whole product is one insight: security comes back, advance does not. Any checker that shows one lump sum hides the decision.
- **Date every fact.** Rent norms, stamp bands and asking rents all carry dates and sources; an undated "market rate" is how a full-month dealer fee survives.
- **Label sample data honestly.** The persona and house are sample data, Bilal's stamp is labelled SAMPLE (minimum band), and the copy says "not legal advice" wherever a legal fact appears.
- **Test without a browser.** Pure logic plus a tiny fake DOM gives fast, dependency-free tests that run anywhere Node runs.

## Fork it

Fork this repo and adapt the pattern to your own local problem: swap `data.js` for your city's dated prices (water tankers, LPG refills, bus fares, generator fuel), keep the checker/planner/guide/spotter structure, and recolour the accent. If your town has a quote nobody can verify, this template is yours.

## Honesty note

Sana Tariq is an illustrative proto-persona — a design hypothesis, not an interviewed participant — and her house at Rs 60,000/month in Johar Town, Lahore is sample data, as is Bilal's Rawalpindi example (stamp Rs 3,000 labelled SAMPLE, minimum band). Facts are dated guides web-searched 30 Dec 2026, not legal advice: Lahore advance/security and dealer norms, Punjab Rented Premises Act 2009 (written agreement, Rent Registrar, tribunal fine), no fixed % increase cap in Punjab (Sindh 10% cap reported), stamp paper Punjab since Oct 2026 Rs 3,000–25,000, police registration within 15 days free in Lahore, and Lahore asking rents Nov 2026 Rs 35,000–450,000 from listings (not verified). Confirm your agreement, stamp band and registration with the Rent Registrar in writing. KarayaPak is an unofficial UX concept by Muhammad Abbas Khan, not affiliated with any rent authority.

## Sources (with dates)

- Lahore rent guides checked 30 Dec 2026 — many landlords 1 month advance + 1–3 months security (budget 2–4 months before keys); dealer commonly 1 month rent from tenant, some half + half; 11-month renewable agreement common.
- Punjab Rented Premises Act 2009 — written agreement compulsory, landlord presents to Rent Registrar, agreement states rent/increase/due date; non-conforming tenancy tenant deposits 5% of annual rent before Rent Tribunal hears (landlord 10%).
- Increase guides checked 30 Dec 2026 — Punjab no fixed % cap (Sindh 10% cap reported), agreement controls, about 10% yearly common.
- Stamp paper Punjab since Oct 2026 — Rs 3,000–25,000 by annual rent; Rs 7,000 in the Rs 60,000-rent example.
- Police tenant registration Lahore — within 15 days, free (guides checked 30 Dec 2026).
- Lahore asking rents Nov 2026 — Rs 35,000–450,000 by area/size (listings, not verified).

Available for new projects: abbasmomand98@gmail.com
