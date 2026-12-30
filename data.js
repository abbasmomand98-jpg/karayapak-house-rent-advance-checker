// KarayaPak canonical data. Demo "today" pinned 30 Dec 2026.
// Grounded facts (web-searched 30 Dec 2026; dated guides,
// not legal advice — use ONLY these):
// Lahore: many landlords ask 1 month advance + 1-3 months
// security — budget 2-4 months of rent before keys.
// Dealer commonly takes 1 month rent from the tenant
// (some split half + half). 11-month renewable agreement
// is common. Punjab Rented Premises Act 2009: written
// agreement compulsory, landlord presents it to the Rent
// Registrar; agreement states rent, increase, due date.
// Punjab has no fixed % cap on increase (Sindh 10% cap
// reported) — the agreement controls; ~10% yearly common.
// Stamp paper Punjab since Oct 2026: Rs 3,000-25,000 by
// annual rent. Example: Rs 60,000 rent + 2 months security
// + 1 month advance + 1 month dealer = Rs 240,000, plus
// Rs 7,000 stamp = Rs 247,000. Police tenant registration
// within 15 days, free (Lahore). Non-conforming tenancy:
// tenant deposits 5% of annual rent as fine before the
// Rent Tribunal hears the case (landlord 10%). Security
// is refundable; advance is consumed by rent. Lahore
// asking rents Nov 2026: Rs 35,000-450,000 by area/size
// (listings, not verified).
// Persona and sample house are SAMPLE data.
const KarayaPakData = {
  today: "2026-12-30",
  persona: { name: "Sana Tariq", age: 29, area: "Johar Town, Lahore",
    rentRs: 60000 },
  canonical: {
    rentRs: 60000, advanceMonths: 1, securityMonths: 2,
    dealerMonths: 1, stampRs: 7000,
    advanceRs: 60000, securityRs: 120000, dealerRs: 60000,
    totalRs: 247000, monthsOfRent: 4.12,
    directTotalRs: 187000, directSavingRs: 60000,
    negotiatedTotalRs: 157000, negotiatedSavingRs: 90000,
    refundableRs: 120000, consumedRs: 127000,
    year1RentRs: 720000,
    increasePct: 10,
    yearMonthlyRs: [60000, 66000, 72600, 79860, 87846],
    fiveYearTotalRs: 4395672,
    fivePctYear5MonthlyRs: 72930,
    tribunalTenantFineRs: 36000, tribunalLandlordFineRs: 72000,
    bilalRentRs: 35000, bilalStampSampleRs: 3000,
    bilalTotalRs: 90500
  },
  // Dated fact cards for the Guide tab. Every row dated.
  guide: [
    { id: "advance-security", name: "Advance + security — Lahore",
      date: "guides checked 30 Dec 2026", price: 0,
      note: "many landlords ask 1 month advance + 1-3 months security; budget 2-4 months of rent before keys" },
    { id: "dealer", name: "Dealer commission",
      date: "guides checked 30 Dec 2026", price: 0,
      note: "commonly 1 month rent from the tenant; some deals split half + half between tenant and landlord" },
    { id: "agreement", name: "Written agreement + Rent Registrar",
      date: "Punjab Rented Premises Act 2009", price: 0,
      note: "written agreement compulsory in Punjab; landlord presents it to the Rent Registrar; it states rent, increase and due date. 11-month renewable agreement is common" },
    { id: "increase", name: "Yearly increase — no Punjab cap",
      date: "guides checked 30 Dec 2026", price: 0,
      note: "Punjab has no fixed % cap on increase (a Sindh 10% cap is reported) — the agreement controls; about 10% yearly is common" },
    { id: "stamp", name: "Stamp paper — Punjab",
      date: "since Oct 2026", price: 0,
      note: "Rs 3,000-25,000 by annual rent. Example at Rs 60,000 rent: Rs 7,000 stamp on top of Rs 240,000 advance + security + dealer" },
    { id: "police", name: "Police tenant registration — Lahore",
      date: "guides checked 30 Dec 2026", price: 0,
      note: "register the tenant with police within 15 days; free in Lahore" },
    { id: "tribunal", name: "Non-conforming tenancy fine",
      date: "Punjab Rented Premises Act 2009", price: 0,
      note: "tenant deposits 5% of annual rent before the Rent Tribunal hears the case (landlord 10%). At Rs 60,000 rent that is Rs 36,000" },
    { id: "asking", name: "Lahore asking rents",
      date: "Nov 2026 listings", price: 0,
      note: "Rs 35,000-450,000 by area and size (listings, not verified). Security is refundable; advance is consumed by rent" }
  ],
  // Worked examples at the canonical figures.
  examples: [
    { date: "Sana Tariq, Johar Town — dealer route (SAMPLE)", price: 247000,
      note: "advance Rs 60,000 + security Rs 120,000 (2 months) + dealer Rs 60,000 + stamp Rs 7,000 = Rs 247,000, 4.12 months of rent" },
    { date: "Same house, direct from owner (SAMPLE)", price: 187000,
      note: "no dealer: Rs 187,000 before keys — saves Rs 60,000 against the dealer route" },
    { date: "Negotiated: 1 month security, half dealer (SAMPLE)", price: 157000,
      note: "Rs 60,000 + Rs 60,000 + Rs 30,000 + Rs 7,000 stamp = Rs 157,000 — saves Rs 90,000 against the dealer route" },
    { date: "Bilal, Rawalpindi — rent Rs 35,000 (SAMPLE)", price: 90500,
      note: "1 month advance + 1 month security + half dealer Rs 17,500 + SAMPLE stamp Rs 3,000 (minimum band) = Rs 90,500" }
  ],
  traps: [
    { title: "Security and advance mixed up",
      fix: "Security (sample Rs 120,000) is refundable at exit; advance (Rs 60,000) is consumed by rent. Get both named separately in writing." },
    { title: "Verbal deal, no written agreement",
      fix: "Punjab Rented Premises Act 2009: written agreement is compulsory and the landlord presents it to the Rent Registrar." },
    { title: "Increase % left blank",
      fix: "Punjab has no fixed % cap (a Sindh 10% cap is reported) — the agreement controls. About 10% yearly is common; write the number down." },
    { title: "Full month dealer fee, no receipt",
      fix: "Dealer commonly takes 1 month rent from the tenant; some split half + half. Ask, and take a receipt either way." },
    { title: "Wrong stamp band, blank papers signed",
      fix: "Punjab stamp paper since Oct 2026 runs Rs 3,000-25,000 by annual rent (Rs 7,000 in the Rs 60,000 example). Never sign blank." },
    { title: "Police registration missed",
      fix: "Register the tenant with police within 15 days — free in Lahore (guides checked 30 Dec 2026)." },
    { title: "No exit record for the security refund",
      fix: "Security comes back less unpaid bills and real damage. Photograph rooms and meter readings on day one and at exit." },
    { title: "Non-conforming tenancy, tribunal surprise",
      fix: "If the tenancy does not conform, the tenant deposits 5% of annual rent (Rs 36,000 at Rs 60,000 rent) before the Rent Tribunal hears the case." }
  ],
  quiz: [
    { q: "A Rs 60,000/month house needs about Rs 247,000 before keys on the dealer route (sample).", a: true,
      why: "Advance Rs 60,000 + security Rs 120,000 + dealer Rs 60,000 + stamp Rs 7,000 = Rs 247,000, 4.12 months of rent." },
    { q: "Security deposit and advance are the same thing.", a: false,
      why: "Security is refundable at exit (less unpaid bills and real damage); advance is consumed by rent." },
    { q: "In Punjab a verbal rent deal is enough.", a: false,
      why: "Punjab Rented Premises Act 2009: written agreement compulsory, landlord presents it to the Rent Registrar." },
    { q: "Punjab law caps yearly rent increase at 10%.", a: false,
      why: "Punjab has no fixed % cap (a Sindh 10% cap is reported); the agreement controls and about 10% yearly is common." },
    { q: "Going direct to the owner can save a full month of dealer fee (sample Rs 60,000).", a: true,
      why: "Dealer commonly takes 1 month rent from the tenant. Sample direct route: Rs 187,000 vs Rs 247,000." },
    { q: "Stamp paper in Punjab is one flat price for every house.", a: false,
      why: "Since Oct 2026 it runs Rs 3,000-25,000 by annual rent; Rs 7,000 in the Rs 60,000-rent example." },
    { q: "Police tenant registration in Lahore is free and due within 15 days.", a: true,
      why: "Guides checked 30 Dec 2026: register within 15 days, free in Lahore." },
    { q: "At 10% yearly increase, Rs 60,000 rent becomes Rs 87,846/month in year 5.", a: true,
      why: "Rs 60,000 → 66,000 → 72,600 → 79,860 → 87,846; 5-year rent total Rs 4,395,672." }
  ],
  checklist: [
    "Written agreement stating rent, increase % and due date",
    "Agreement presented to the Rent Registrar (Punjab)",
    "Advance and security named separately, with receipts",
    "Dealer fee agreed (full month or half + half), receipt taken",
    "Stamp paper in the right band (Punjab Rs 3,000-25,000)",
    "Police tenant registration within 15 days (free, Lahore)",
    "Day-one photos + meter readings for the security refund"
  ],
  facts: [
    "Lahore guides checked 30 Dec 2026: many landlords ask 1 month advance + 1-3 months security — budget 2-4 months of rent before keys",
    "Dealer commonly takes 1 month rent from the tenant; some deals split half + half (guides checked 30 Dec 2026)",
    "Punjab Rented Premises Act 2009: written agreement compulsory, landlord presents it to the Rent Registrar; agreement states rent, increase, due date; 11-month renewable agreement common",
    "Punjab has no fixed % cap on increase (Sindh 10% cap reported) — the agreement controls; about 10% yearly is common",
    "Stamp paper Punjab since Oct 2026: Rs 3,000-25,000 by annual rent; Rs 7,000 in the Rs 60,000-rent example (Rs 240,000 + Rs 7,000 = Rs 247,000)",
    "Police tenant registration within 15 days, free in Lahore (guides checked 30 Dec 2026)",
    "Non-conforming tenancy: tenant deposits 5% of annual rent before the Rent Tribunal hears the case (landlord 10%) — Rs 36,000 at Rs 60,000 rent",
    "Lahore asking rents Nov 2026: Rs 35,000-450,000 by area/size (listings, not verified); security refundable, advance consumed"
  ]
};
if (typeof module !== "undefined") module.exports = KarayaPakData;
