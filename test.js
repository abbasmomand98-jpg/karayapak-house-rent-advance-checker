// KarayaPak unit tests — node test.js
const D = require("./data.js");
const L = require("./logic.js");
let n = 0;
function eq(actual, expected, msg) {
  n++;
  if (actual !== expected) {
    console.error("FAIL:", msg, "expected", expected, "got", actual);
    process.exit(1);
  }
}
function ok(cond, msg) { n++; if (!cond) { console.error("FAIL:", msg); process.exit(1); } }

// Canonical data
eq(D.today, "2026-12-30", "today pinned");
eq(D.persona.name, "Sana Tariq", "persona");
eq(D.persona.age, 29, "persona age");
eq(D.persona.rentRs, 60000, "persona rent");
eq(D.canonical.totalRs, 247000, "canonical total");
eq(D.traps.length, 8, "8 traps");
eq(D.quiz.length, 8, "8 quiz");
eq(D.checklist.length, 7, "7 checklist");
ok(D.guide.every(g => g.date && g.note), "every guide card dated");
ok(D.facts.some(f => f.includes("Rent Registrar")), "registrar in facts");
ok(D.facts.some(f => f.includes("no fixed % cap")), "no Punjab cap in facts");
ok(D.facts.some(f => f.includes("15 days")), "police registration in facts");

// Checker canonical sample: rent Rs 60,000, 1 + 2 + 1 months, stamp Rs 7,000
const c = L.moveIn({ rentRs: 60000, advanceMonths: 1, securityMonths: 2,
  dealerMonths: 1, stampRs: 7000 });
eq(c.advanceRs, 60000, "advance Rs 60,000");
eq(c.securityRs, 120000, "security Rs 120,000");
eq(c.dealerRs, 60000, "dealer Rs 60,000");
eq(c.stampRs, 7000, "stamp Rs 7,000");
eq(c.totalRs, 247000, "total Rs 247,000");
eq(c.monthsOfRent, 4.12, "4.12 months of rent");
eq(c.refundableRs, 120000, "refundable Rs 120,000");
eq(c.consumedRs, 127000, "consumed Rs 127,000");
eq(c.refundableRs + c.consumedRs, c.totalRs, "refundable + consumed = total");
ok(c.verdict.includes("DEALER ROUTE"), "dealer verdict");

// Routes: dealer / direct / negotiated
const r = L.routes(60000, 7000);
eq(r.length, 3, "3 routes");
eq(r[0].totalRs, 247000, "dealer route Rs 247,000");
eq(r[0].savingVsDealerRs, 0, "dealer saves nothing");
eq(r[1].totalRs, 187000, "direct Rs 187,000");
eq(r[1].savingVsDealerRs, 60000, "direct saves Rs 60,000");
eq(r[1].refundableRs, 120000, "direct refundable Rs 120,000");
eq(r[1].consumedRs, 67000, "direct consumed Rs 67,000");
eq(r[2].totalRs, 157000, "negotiated Rs 157,000");
eq(r[2].savingVsDealerRs, 90000, "negotiated saves Rs 90,000");
eq(r[2].refundableRs, 60000, "negotiated refundable Rs 60,000");
eq(r[2].consumedRs, 97000, "negotiated consumed Rs 97,000");
// Negotiated arithmetic: 60,000 + 60,000 + 30,000 + 7,000
eq(60000 + 60000 + 30000 + 7000, 157000, "negotiated parts sum");
// Direct arithmetic: 60,000 + 120,000 + 0 + 7,000
eq(60000 + 120000 + 7000, 187000, "direct parts sum");

// Second sample: Bilal, Rawalpindi, rent Rs 35,000,
// 1 + 1 + half dealer + SAMPLE stamp Rs 3,000 = Rs 90,500
const b = L.moveIn({ rentRs: 35000, advanceMonths: 1, securityMonths: 1,
  dealerMonths: 0.5, stampRs: 3000 });
eq(b.advanceRs, 35000, "Bilal advance");
eq(b.securityRs, 35000, "Bilal security");
eq(b.dealerRs, 17500, "Bilal half dealer Rs 17,500");
eq(b.totalRs, 90500, "Bilal total Rs 90,500");
eq(b.refundableRs, 35000, "Bilal refundable");
eq(b.consumedRs, 55500, "Bilal consumed");
ok(b.verdict.includes("HALF DEALER"), "Bilal verdict");

// Checker edge cases
eq(L.moveIn({ rentRs: 0, advanceMonths: 1, securityMonths: 2,
  dealerMonths: 1, stampRs: 7000 }).totalRs, 7000, "zero rent keeps stamp");
ok(L.moveIn({ rentRs: 0 }).verdict.includes("ENTER"), "zero rent verdict");
eq(L.moveIn({ rentRs: "abc", advanceMonths: null }).rent, 0, "garbage rent");
eq(L.moveIn({ rentRs: 60000, advanceMonths: 1, securityMonths: 3,
  dealerMonths: 0, stampRs: 7000 }).totalRs, 247000, "3 months security direct");
ok(L.moveIn({ rentRs: 60000, dealerMonths: 0 }).verdict.includes("DIRECT"),
  "direct verdict");

// Planner: 10%/yr canonical
const p = L.increasePlan({ rentRs: 60000, yearlyPct: 10, years: 5 });
eq(p.rows.length, 5, "5 years");
eq(p.rows[0].monthlyRs, 60000, "year 1 monthly");
eq(p.rows[1].monthlyRs, 66000, "year 2 monthly Rs 66,000");
eq(p.rows[2].monthlyRs, 72600, "year 3 monthly Rs 72,600");
eq(p.rows[3].monthlyRs, 79860, "year 4 monthly Rs 79,860");
eq(p.rows[4].monthlyRs, 87846, "year 5 monthly Rs 87,846");
eq(p.year1AnnualRs, 720000, "year 1 rent Rs 720,000");
eq(p.rows[4].annualRs, 1054152, "year 5 annual");
eq(p.totalRs, 4395672, "5-year total Rs 4,395,672");
eq(p.finalMonthlyRs, 87846, "final monthly");
// Independent sum check
eq((60000 + 66000 + 72600 + 79860 + 87846) * 12, 4395672, "5yr sum check");
// 5%/yr comparison: year 5 = 60,000 x 1.05^4 = 72,930.375 -> 72,930
const p5 = L.increasePlan({ rentRs: 60000, yearlyPct: 5, years: 5 });
eq(p5.rows[1].monthlyRs, 63000, "5% year 2");
eq(p5.rows[4].monthlyRs, 72930, "5% year 5 Rs 72,930");
ok(Math.abs(60000 * Math.pow(1.05, 4) - 72930.375) < 0.001, "5% exact");
// 0% increase stays flat
const p0 = L.increasePlan({ rentRs: 60000, yearlyPct: 0, years: 5 });
eq(p0.finalMonthlyRs, 60000, "0% flat");
eq(p0.totalRs, 3600000, "0% total");
// Planner edges
eq(L.increasePlan({ rentRs: 60000, yearlyPct: 10, years: 1 }).totalRs,
  720000, "1 year total");
eq(L.increasePlan({ rentRs: 0, yearlyPct: 10 }).totalRs, 0, "zero rent plan");

// Tribunal fine: tenant 5% annual, landlord 10%
const f = L.tribunalFine(60000);
eq(f.annualRs, 720000, "annual rent Rs 720,000");
eq(f.tenantRs, 36000, "tenant fine Rs 36,000");
eq(f.landlordRs, 72000, "landlord fine Rs 72,000");
eq(L.tribunalFine(35000).tenantRs, 21000, "Bilal tenant fine");
eq(L.tribunalFine(0).tenantRs, 0, "zero rent fine");

// Dated guide values
const byId = {}; D.guide.forEach(g => { byId[g.id] = g; });
ok(byId["stamp"].note.includes("3,000-25,000"), "stamp band");
ok(byId["stamp"].date.includes("Oct 2026"), "stamp dated Oct 2026");
ok(byId["agreement"].note.includes("Rent Registrar"), "registrar card");
ok(byId["increase"].note.includes("no fixed % cap"), "no cap card");
ok(byId["police"].note.includes("15 days"), "police card");
ok(byId["tribunal"].note.includes("36,000"), "tribunal card");
ok(byId["asking"].note.includes("35,000-450,000"), "asking rents card");
eq(D.examples[0].price, 247000, "example dealer route");
eq(D.examples[1].price, 187000, "example direct");
eq(D.examples[2].price, 157000, "example negotiated");
eq(D.examples[3].price, 90500, "example Bilal");

// Quiz + progress + formatting
eq(L.scoreQuiz(D.quiz, D.quiz.map(q => q.a)).score, 8, "quiz perfect");
eq(L.scoreQuiz(D.quiz, D.quiz.map(() => null)).score, 0, "quiz blank");
eq(L.progress(7, 7).pct, 100, "progress full");
eq(L.progress(0, 7).pct, 0, "progress empty");
eq(L.rs(247000), "Rs 247,000", "rs format");
eq(L.rs(4395672), "Rs 4,395,672", "rs big format");
eq(L.rs2(7000), "Rs 7,000.00", "rs2 format");

console.log(n + " unit assertions passed");
