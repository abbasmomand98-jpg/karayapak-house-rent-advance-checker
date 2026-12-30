// KarayaPak DOM smoke test — fake DOM, node dom-smoke.js
const fs = require("fs");
let n = 0;
function ok(cond, msg) { n++; if (!cond) { console.error("FAIL:", msg); process.exit(1); } }
function has(id, s, msg) { ok(els[id].innerHTML.includes(s) || els[id].textContent.includes(s), msg + " (missing: " + s + ")"); }

class El {
  constructor(tag) {
    this.tagName = tag; this.children = []; this.style = {}; this.className = "";
    this._innerHTML = ""; this.textContent = ""; this.value = ""; this.checked = false;
    this.selected = false; this.listeners = {};
  }
  set innerHTML(v) {
    this._innerHTML = v;
    const re = /id="([^"]+)"/g; let m;
    while ((m = re.exec(v))) { if (!els[m[1]]) els[m[1]] = new El("div"); }
  }
  get innerHTML() { return this._innerHTML; }
  appendChild(c) {
    this.children.push(c);
    if (c.selected) this.value = c.value;
    if (!this.value) this.value = c.value;
    return c;
  }
  addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); }
  dispatch(ev) { (this.listeners[ev] || []).forEach(fn => fn()); }
}

const html = fs.readFileSync(__dirname + "/index.html", "utf8");
const els = {};
let m; const idRe = /id="([^"]+)"/g;
while ((m = idRe.exec(html))) els[m[1]] = new El("div");
ok(Object.keys(els).length >= 20, "index.html exposes ids");
const valRe = /id="([^"]+)"[^>]*value="([^"]*)"/g;
while ((m = valRe.exec(html))) els[m[1]].value = m[2];

global.document = {
  getElementById: id => { if (!els[id]) els[id] = new El("div"); return els[id]; },
  createElement: tag => new El(tag)
};

global.KarayaPakData = require("./data.js");
global.KarayaPakLogic = require("./logic.js");
require("./app.js");

// Initial checker: Sana Tariq sample, rent Rs 60,000, 1+2+1, stamp Rs 7,000
has("check-result", "Rs 247,000 before keys", "canonical total");
has("check-result", "4.12 months of rent", "months of rent");
has("check-result", "Rs 120,000", "security refundable");
has("check-result", "Rs 127,000", "consumed");
has("check-result", "Rs 187,000", "direct route");
has("check-result", "Rs 157,000", "negotiated route");
has("check-result", "saves Rs 90,000", "negotiated saving");
has("check-result", "DEALER ROUTE", "dealer verdict");
has("check-summary", "not legal advice", "honesty note");
// Direct owner recomputes (dealer 0)
els["check-dealer"].value = "0"; els["check-btn"].dispatch("click");
has("check-result", "Rs 187,000 before keys", "direct total recomputed");
has("check-result", "DIRECT OWNER", "direct verdict");
// Bilal sample recomputes
els["check-rent"].value = "35000"; els["check-security"].value = "1";
els["check-dealer"].value = "0.5"; els["check-stamp"].value = "3000";
els["check-btn"].dispatch("click");
has("check-result", "Rs 90,500 before keys", "Bilal total recomputed");

// Planner canonical (10%/yr)
has("plan-result", "Rs 87,846/month by year 5", "planner hero");
has("plan-result", "Rs 66,000", "year 2 monthly");
has("plan-result", "Rs 72,600", "year 3 monthly");
has("plan-result", "Rs 79,860", "year 4 monthly");
has("plan-result", "Rs 720,000", "year 1 annual");
has("plan-result", "Rs 4,395,672", "5-year total");
has("plan-result", "Rs 72,930/mo", "5% comparison");
has("plan-result", "Rs 36,000", "tribunal fine");
has("checklist-progress", "0 of 7", "checklist start");
els["check-item-0"].checked = true; els["check-item-0"].dispatch("change");
has("checklist-progress", "1 of 7", "checklist progress");
// 5% increase recomputes
els["plan-pct"].value = "5"; els["plan-btn"].dispatch("click");
has("plan-result", "Rs 72,930/month by year 5", "5% planner hero");

// Guide
has("guide-list", "Rent Registrar", "registrar card");
has("guide-list", "Oct 2026", "stamp dated");
has("guide-list", "15 days", "police card");
has("guide-list", "no fixed % cap", "no cap card");
has("examples-list", "Rs 247,000", "dealer example");
has("examples-list", "Rs 90,500", "Bilal example");

// Spotter
has("flags-list", "Security and advance mixed up", "trap 1");
has("flags-list", "Rent Tribunal", "trap 8");
has("facts-strip", "Punjab Rented Premises Act 2009", "act fact");
has("facts-strip", "35,000-450,000", "asking rents fact");
const D = global.KarayaPakData;
D.quiz.forEach((q, i) => { els["quiz-" + i + (q.a ? "-true" : "-false")].checked = true; });
els["quiz-btn"].dispatch("click");
has("quiz-result", "8 of 8", "quiz perfect score");
has("quiz-result", "Rs 247,000 before keys", "quiz reward line");

// Tabs (Checker / Planner / Guide / Spotter)
els["tab-planner"].dispatch("click");
ok(els["section-planner"].style.display === "", "planner visible");
ok(els["section-checker"].style.display === "none", "checker hidden");
ok(els["tab-planner"].className.includes("active"), "planner tab active");
els["tab-guide"].dispatch("click");
ok(els["section-guide"].style.display === "", "guide visible");
els["tab-checker"].dispatch("click");
ok(els["section-checker"].style.display === "", "checker visible again");

// Reset
els["reset-demo"].dispatch("click");
has("check-result", "Rs 247,000 before keys", "reset checker");
has("plan-result", "Rs 87,846/month by year 5", "reset planner");
ok(els["quiz-result"].innerHTML === "", "reset quiz cleared");

// HTML honesty + structure
["SAMPLE DATA", "sample data", "unofficial",
 "abbasmomand98@gmail.com", "Rs 60,000 rent. Rs 247,000 to move in.",
 "Sana Tariq", "Rs 247,000", "4.12 months", "Rent Registrar",
 "not legal advice", "in writing"].forEach(s => ok(html.includes(s), "html contains " + s));
["data.js", "logic.js", "app.js", "style.css"].forEach(f => ok(html.includes(f), "html loads " + f));
ok(!html.includes("342 9011609"), "no mobile number in html");

console.log(n + " DOM assertions passed");
