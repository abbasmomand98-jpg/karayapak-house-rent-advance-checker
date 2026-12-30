// KarayaPak demo wiring. "Today" is pinned to 2026-12-30 so
// the sample story (Sana Tariq, Johar Town, Lahore) stays
// stable and the Dec 2026 dated facts are "today".
(function () {
  var D = KarayaPakData, L = KarayaPakLogic;
  var TODAY = D.today; // "2026-12-30"
  function el(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function row(name, sub, val) {
    return '<div class="row"><div><span class="name">' + esc(name) + '</span>' +
      '<div class="sub">' + esc(sub) + '</div></div><div class="val">' + esc(val) + '</div></div>';
  }

  var tabs = ["checker", "planner", "guide", "spotter"];
  tabs.forEach(function (t) {
    el("tab-" + t).addEventListener("click", function () {
      tabs.forEach(function (u) {
        el("section-" + u).style.display = u === t ? "" : "none";
        el("tab-" + u).className = "tab-btn" + (u === t ? " active" : "");
      });
    });
  });

  // Checker — rent / advance / security / dealer / stamp.
  function renderCheck() {
    var r = L.moveIn({
      rentRs: el("check-rent").value,
      advanceMonths: el("check-advance").value,
      securityMonths: el("check-security").value,
      dealerMonths: el("check-dealer").value,
      stampRs: el("check-stamp").value
    });
    var big = L.rs(r.totalRs) + " before keys · " +
      r.monthsOfRent.toFixed(2) + " months of rent";
    var body = "Rent " + L.rs(r.rent) + "/month (sample): advance " +
      L.rs(r.advanceRs) + " + security " + L.rs(r.securityRs) +
      " + dealer " + L.rs(r.dealerRs) + " + stamp " + L.rs(r.stampRs) +
      ". Refundable at exit " + L.rs(r.refundableRs) +
      "; consumed " + L.rs(r.consumedRs) +
      ". Verdict: " + r.verdict + ".";
    var html = '<div class="hero"><p class="eyebrow">MOVE-IN CHECK · ' +
      esc(TODAY) + '</p><div class="big">' + esc(big) + '</div><p>' +
      esc(body) + '</p></div>';
    html += row("Advance (consumed by rent)",
      r.advanceMonths + " month(s) x " + L.rs(r.rent),
      L.rs(r.advanceRs));
    html += row("Security (refundable at exit)",
      r.securityMonths + " month(s) x " + L.rs(r.rent) +
        ", less unpaid bills / real damage",
      L.rs(r.securityRs));
    html += row("Dealer fee (never comes back)",
      r.dealerMonths + " month(s) x " + L.rs(r.rent) +
        " — commonly 1 month, some half + half",
      L.rs(r.dealerRs));
    html += row("Stamp paper",
      "Punjab since Oct 2026: Rs 3,000-25,000 by annual rent",
      L.rs(r.stampRs));
    html += row("Total before keys",
      L.rs(r.advanceRs) + " + " + L.rs(r.securityRs) + " + " +
        L.rs(r.dealerRs) + " + " + L.rs(r.stampRs),
      L.rs(r.totalRs));
    html += row("Refundable vs consumed",
      "security back at exit; advance + dealer + stamp gone",
      L.rs(r.refundableRs) + " / " + L.rs(r.consumedRs));
    L.routes(r.rent, r.stampRs).forEach(function (route) {
      html += row(route.label,
        route.savingVsDealerRs > 0
          ? "saves " + L.rs(route.savingVsDealerRs) + " vs dealer route"
          : "the full dealer-route total",
        L.rs(route.totalRs));
    });
    el("check-result").innerHTML = html;
    el("check-summary").textContent =
      "Canonical check: Sana Tariq (sample), rent Rs 60,000 — " +
      "advance Rs 60,000 + security Rs 120,000 + dealer Rs 60,000 + " +
      "stamp Rs 7,000 = Rs 247,000 (4.12 months). Direct owner " +
      "Rs 187,000; negotiated Rs 157,000. Refundable Rs 120,000, " +
      "consumed Rs 127,000. Sample data; dated guides, " +
      "not legal advice.";
  }
  el("check-btn").addEventListener("click", renderCheck);
  ["check-rent", "check-advance", "check-security", "check-dealer",
   "check-stamp"]
    .forEach(function (id) { el(id).addEventListener("change", renderCheck); });

  // Planner — rent / yearly increase % over 5 years.
  function renderPlan() {
    var r = L.increasePlan({
      rentRs: el("plan-rent").value,
      yearlyPct: el("plan-pct").value,
      years: 5
    });
    var big = L.rs(r.finalMonthlyRs) + "/month by year 5";
    var body = "Rent " + L.rs(r.rent) + "/month (sample) at " +
      r.yearlyPct + "% yearly increase: year 1 rent " +
      L.rs(r.year1AnnualRs) + ", 5-year rent total " + L.rs(r.totalRs) +
      ". Punjab has no fixed % cap — the agreement controls.";
    var html = '<div class="hero"><p class="eyebrow">5-YEAR PLANNER · ' +
      esc(TODAY) + '</p><div class="big">' + esc(big) + '</div><p>' +
      esc(body) + '</p></div>';
    r.rows.forEach(function (rowY) {
      html += row("Year " + rowY.year,
        L.rs(rowY.monthlyRs) + "/month x 12",
        L.rs(rowY.annualRs) + "/yr");
    });
    html += row("5-year rent total",
      "sum of years 1-5 at " + r.yearlyPct + "% yearly",
      L.rs(r.totalRs));
    [5, 10].forEach(function (pct) {
      var cmp = L.increasePlan({ rentRs: r.rent, yearlyPct: pct, years: 5 });
      html += row("Compare at " + pct + "%/yr",
        "year 5 monthly rent; 5-year total " + L.rs(cmp.totalRs),
        L.rs(cmp.finalMonthlyRs) + "/mo");
    });
    L.routes(r.rent, D.canonical.stampRs).forEach(function (route) {
      html += row("Negotiate: " + route.label,
        route.savingVsDealerRs > 0
          ? "saves " + L.rs(route.savingVsDealerRs) + " before keys"
          : "stamp Rs 7,000 sample included",
        L.rs(route.totalRs));
    });
    var fine = L.tribunalFine(r.rent);
    html += row("Tribunal fine if non-conforming",
      "tenant deposits 5% of annual rent " + L.rs(fine.annualRs) +
        " before the Rent Tribunal hears the case",
      L.rs(fine.tenantRs));
    el("plan-result").innerHTML = html;
    el("checklist-list").innerHTML = D.checklist.map(function (c, i) {
      return '<div class="check-item"><label><input type="checkbox" id="check-item-' + i +
        '"> ' + esc(c) + "</label></div>";
    }).join("");
    D.checklist.forEach(function (c, i) {
      el("check-item-" + i).addEventListener("change", renderProgress);
    });
    renderProgress();
  }
  function renderProgress() {
    var done = 0;
    D.checklist.forEach(function (c, i) { if (el("check-item-" + i).checked) done++; });
    var p = L.progress(done, D.checklist.length);
    el("checklist-progress").textContent = p.done + " of " + p.total +
      " before-you-sign checks done (" + p.pct + "%)";
  }
  el("plan-btn").addEventListener("click", renderPlan);
  ["plan-rent", "plan-pct"]
    .forEach(function (id) { el(id).addEventListener("change", renderPlan); });

  // Guide — dated fact cards + worked examples.
  function renderGuide() {
    el("guide-list").innerHTML = D.guide.map(function (g) {
      return row(g.name + " · " + g.date, g.note, "dated");
    }).join("");
    el("examples-list").innerHTML = D.examples.map(function (e) {
      return row(e.date, e.note, L.rs(e.price));
    }).join("");
    var bilal = L.moveIn({ rentRs: 35000, advanceMonths: 1,
      securityMonths: 1, dealerMonths: 0.5, stampRs: 3000 });
    el("examples-list").innerHTML +=
      row("Bilal check — Rs 35,000 + Rs 35,000 + Rs 17,500 + Rs 3,000",
        "SAMPLE stamp Rs 3,000 (minimum band); half dealer",
        L.rs(bilal.totalRs));
  }

  // Spotter — quiz, traps, facts.
  function renderSpotter() {
    el("quiz-list").innerHTML = D.quiz.map(function (q, i) {
      return '<div class="quiz-item"><p>' + (i + 1) + ". " + esc(q.q) + "</p>" +
        '<label><input type="radio" name="quiz-' + i + '" id="quiz-' + i + '-true"> True</label> ' +
        '<label><input type="radio" name="quiz-' + i + '" id="quiz-' + i + '-false"> False</label></div>';
    }).join("");
    el("flags-list").innerHTML = D.traps.map(function (t, i) {
      return row((i + 1) + ". " + t.title, t.fix, "TRAP");
    }).join("");
    el("facts-strip").innerHTML = D.facts.map(function (f) {
      return row(f, "dated as labelled", "FACT");
    }).join("");
  }
  function renderQuiz() {
    var answers = D.quiz.map(function (q, i) {
      if (el("quiz-" + i + "-true").checked) return true;
      if (el("quiz-" + i + "-false").checked) return false;
      return null;
    });
    var r = L.scoreQuiz(D.quiz, answers);
    var html = '<div class="hero"><p class="eyebrow">SPOTTER QUIZ</p>' +
      '<div class="big">' + r.score + " of " + r.total + '</div><p>' +
      (r.score === r.total ? "Rs 247,000 before keys — no rent trap can fool you."
        : "Check the traps below, then try again before you pay.") + "</p></div>";
    html += r.detail.map(function (d, i) {
      return row("Q" + (i + 1) + (d.ok ? " — correct" : " — not yet"), d.why, d.ok ? "OK" : "TRAP");
    }).join("");
    el("quiz-result").innerHTML = html;
  }
  el("quiz-btn").addEventListener("click", renderQuiz);

  el("reset-demo").addEventListener("click", function () {
    el("check-rent").value = "60000";
    el("check-advance").value = "1";
    el("check-security").value = "2";
    el("check-dealer").value = "1";
    el("check-stamp").value = "7000";
    el("plan-rent").value = "60000";
    el("plan-pct").value = "10";
    renderCheck(); renderPlan(); renderGuide(); renderSpotter();
    el("quiz-result").innerHTML = "";
  });

  renderCheck(); renderPlan(); renderGuide(); renderSpotter();
})();
