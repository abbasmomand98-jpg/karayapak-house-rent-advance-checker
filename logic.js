// KarayaPak pure logic — no DOM, unit-testable in Node.
// Facts are dated guides, not legal advice (see data.js).
// Persona and sample house are sample data.
const KarayaPakLogic = (() => {
  function rs(n) { return "Rs " + Math.round(Number(n)).toLocaleString("en-US"); }
  function rs2(n) {
    return "Rs " + Number(n).toLocaleString("en-US",
      { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function num(v) { return Math.max(0, Number(v) || 0); }
  function round2(n) { return Math.round(n * 100) / 100; }
  function round0(n) { return Math.round(n); }

  // Checker: rent + advance/security/dealer months + stamp.
  // Canonical sample (Sana Tariq, Johar Town, Lahore):
  // rent Rs 60,000, advance 1 month Rs 60,000, security
  // 2 months Rs 120,000, dealer 1 month Rs 60,000, stamp
  // Rs 7,000. Total Rs 247,000 = 4.12 months of rent.
  // Refundable at exit: security Rs 120,000 (less unpaid
  // bills / real damage). Consumed: advance + dealer +
  // stamp = Rs 127,000. Security is refundable; advance
  // is consumed by rent — never mix the two.
  function moveIn(input) {
    const rent = num(input.rentRs);
    const advanceMonths = num(input.advanceMonths);
    const securityMonths = num(input.securityMonths);
    const dealerMonths = num(input.dealerMonths);
    const stampRs = num(input.stampRs);
    const advanceRs = round0(rent * advanceMonths);
    const securityRs = round0(rent * securityMonths);
    const dealerRs = round0(rent * dealerMonths);
    const totalRs = advanceRs + securityRs + dealerRs + stampRs;
    return {
      rent, advanceMonths, securityMonths, dealerMonths, stampRs,
      advanceRs, securityRs, dealerRs, totalRs,
      monthsOfRent: rent > 0 ? round2(totalRs / rent) : 0,
      refundableRs: securityRs,
      consumedRs: totalRs - securityRs,
      verdict: rent <= 0
        ? "ENTER THE MONTHLY RENT FIRST"
        : dealerMonths >= 1
          ? "DEALER ROUTE — ASK HALF + HALF OR GO DIRECT"
          : dealerMonths > 0
            ? "HALF DEALER — CHECK SECURITY MONTHS NEXT"
            : "DIRECT OWNER — NO DEALER FEE IN THIS TOTAL"
    };
  }

  // Three routes for the same house and stamp.
  // Canonical (rent Rs 60,000, stamp Rs 7,000): dealer
  // route Rs 247,000; direct owner Rs 187,000 (saves
  // Rs 60,000); negotiated 1 month security + half dealer
  // Rs 157,000 (saves Rs 90,000 vs dealer route).
  function routes(rentRs, stampRs) {
    const defs = [
      { id: "dealer", label: "Dealer route (1 + 2 + 1 months)",
        advanceMonths: 1, securityMonths: 2, dealerMonths: 1 },
      { id: "direct", label: "Direct owner (no dealer)",
        advanceMonths: 1, securityMonths: 2, dealerMonths: 0 },
      { id: "negotiated", label: "Negotiated (1 month security, half dealer)",
        advanceMonths: 1, securityMonths: 1, dealerMonths: 0.5 }
    ];
    const out = defs.map(function (d) {
      const r = moveIn({ rentRs, stampRs,
        advanceMonths: d.advanceMonths,
        securityMonths: d.securityMonths,
        dealerMonths: d.dealerMonths });
      return { id: d.id, label: d.label, totalRs: r.totalRs,
        refundableRs: r.refundableRs, consumedRs: r.consumedRs,
        monthsOfRent: r.monthsOfRent, savingVsDealerRs: 0 };
    });
    out.forEach(function (r) {
      r.savingVsDealerRs = out[0].totalRs - r.totalRs;
    });
    return out;
  }

  // Planner: yearly increase compounding. Punjab has no
  // fixed % cap — the agreement controls; ~10% yearly is
  // common. Canonical: rent Rs 60,000 at 10%/yr gives
  // monthly 60,000 / 66,000 / 72,600 / 79,860 / 87,846,
  // year 1 rent Rs 720,000, 5-year total Rs 4,395,672.
  // At 5%/yr year 5 is Rs 72,930/month (60,000 x 1.05^4
  // = 72,930.375, rounded). Monthly rent rounded to
  // whole rupees; annual = monthly x 12.
  function increasePlan(input) {
    const rent = num(input.rentRs);
    const pct = num(input.yearlyPct);
    const years = Math.max(1, Math.min(10,
      round0(num(input.years) || 5)));
    const rows = [];
    let totalRs = 0;
    for (let y = 1; y <= years; y++) {
      const monthlyRs = round0(rent * Math.pow(1 + pct / 100, y - 1));
      const annualRs = monthlyRs * 12;
      totalRs += annualRs;
      rows.push({ year: y, monthlyRs, annualRs });
    }
    return { rent, yearlyPct: pct, years, rows, totalRs,
      firstMonthlyRs: rows[0].monthlyRs,
      finalMonthlyRs: rows[rows.length - 1].monthlyRs,
      year1AnnualRs: rows[0].annualRs };
  }

  // Non-conforming tenancy fine before the Rent Tribunal
  // hears the case: tenant 5% of annual rent, landlord
  // 10%. Canonical rent Rs 60,000: tenant Rs 36,000,
  // landlord Rs 72,000.
  function tribunalFine(rentRs) {
    const annualRs = round0(num(rentRs) * 12);
    return { annualRs,
      tenantRs: round0(annualRs * 0.05),
      landlordRs: round0(annualRs * 0.10) };
  }

  function scoreQuiz(quiz, answers) {
    let score = 0; const detail = quiz.map((item, i) => {
      const ok = answers[i] === item.a; if (ok) score++;
      return { ok, why: item.why };
    });
    return { score, total: quiz.length, detail };
  }
  function progress(done, totalItems) {
    return { done, total: totalItems,
      pct: totalItems ? Math.round(done / totalItems * 100) : 0 };
  }
  return { rs, rs2, moveIn, routes, increasePlan, tribunalFine,
           scoreQuiz, progress };
})();
if (typeof module !== "undefined") module.exports = KarayaPakLogic;
