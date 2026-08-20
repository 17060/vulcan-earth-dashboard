#!/usr/bin/env node
/**
 * Consistency audit for vulcan-earth-assessment.html
 * Run: node scripts/audit-dashboard.js
 * Exit 1 on high-severity findings.
 */
const fs = require("fs");
const path = require("path");

const htmlPath = path.join(__dirname, "..", "vulcan-earth-assessment.html");
const html = fs.readFileSync(htmlPath, "utf8");
const script = html.match(/<script>([\s\S]*)<\/script>/)[1];
const issues = [];
const issue = (sev, id, msg, detail) => issues.push({ sev, id, msg, detail });

const cut = script.search(/\n\s*setInterval\(/);
if (cut < 0) throw new Error("Could not locate boot section");
const code = script.slice(0, cut);

const mocks = `
var location = { hash: "", href: "http://local/" };
var window = { addEventListener() {}, location };
var document = {
  getElementById(id) {
    if (!this._els) this._els = {};
    if (!this._els[id]) {
      this._els[id] = {
        id, innerHTML: "", textContent: "",
        addEventListener() {},
        getAttribute() { return null; },
        closest() { return null; },
      };
    }
    return this._els[id];
  },
};
var navigator = { clipboard: { writeText: async () => {} } };
var alert = () => {};
var setInterval = () => 0;
var setTimeout = () => 0;
`;

const sandbox = {};
new Function(
  "exports",
  mocks +
    "\n" +
    code +
    "\n" +
    `
exports.KPI = KPI;
exports.NUCLEAR_POWERS = NUCLEAR_POWERS;
exports.GDP_POWERS = GDP_POWERS;
exports.MILEX_TOP = MILEX_TOP;
exports.DOMAINS = DOMAINS;
exports.overviewView = overviewView;
exports.economyView = economyView;
exports.militaryView = militaryView;
exports.nuclearView = nuclearView;
exports.diplomacyView = diplomacyView;
exports.technologyView = technologyView;
exports.demographicsView = demographicsView;
exports.climateView = climateView;
exports.firstContactView = firstContactView;
exports.domainContent = domainContent;
exports.setDomain = (d) => { currentDomain = d; };
exports.esc = esc;
exports.callout = callout;
exports.table = table;
`
)(sandbox);

const { KPI, NUCLEAR_POWERS, GDP_POWERS, MILEX_TOP, DOMAINS } = sandbox;

const nucTotal = NUCLEAR_POWERS.reduce((s, n) => s + n[2], 0);
const nucDeployed = NUCLEAR_POWERS.reduce((s, n) => s + n[3], 0);
if (nucTotal !== KPI.nuclearTotal) {
  issue("high", "nuclear-total-mismatch", `table sum ${nucTotal} != KPI ${KPI.nuclearTotal}`);
}
if (nucDeployed !== KPI.nuclearDeployed) {
  issue("high", "nuclear-deployed-mismatch", `table sum ${nucDeployed} != KPI ${KPI.nuclearDeployed}`);
}

const impliedShare = +((KPI.usMilexBillion / KPI.milexBillion) * 100).toFixed(1);
if (Math.abs(impliedShare - KPI.usMilexShare) > 0.05) {
  issue(
    "high",
    "milex-share-inconsistent",
    `share ${KPI.usMilexShare} vs computed ${impliedShare}`
  );
}

GDP_POWERS.forEach((p) => {
  const calc = +((p[3] / KPI.gdpTrillion) * 100).toFixed(1);
  if (Math.abs(calc - p[4]) > 0.2) {
    issue("med", "gdp-share-drift", `${p[1]} listed ${p[4]} calc ${calc}`);
  }
});

if (/location\.hash\s*=\s*currentDomain;\s*\n\s*render\(\);/.test(script)) {
  issue("high", "double-render-on-pill-click", "pill click still double-renders");
}

const dfh = script.split("function domainFromHash")[1].slice(0, 500);
if (!/currentDomain\s*=\s*["']overview["']/.test(dfh)) {
  issue("med", "hash-clear-ignored", "empty hash does not reset to overview");
}

const calloutSrc = sandbox.callout.toString();
if (!calloutSrc.includes("html") || !calloutSrc.includes("esc(body)")) {
  issue("med", "callout-escape", "callout should escape body by default");
}

const t = sandbox.table(["A"], [["<b>x</b>"]]);
if (t.includes("<b>x</b>")) issue("high", "table-xss", "table() failed to escape");

const views = {
  overview: sandbox.overviewView,
  economy: sandbox.economyView,
  military: sandbox.militaryView,
  nuclear: sandbox.nuclearView,
  diplomacy: sandbox.diplomacyView,
  technology: sandbox.technologyView,
  demographics: sandbox.demographicsView,
  climate: sandbox.climateView,
  firstContact: sandbox.firstContactView,
};

for (const [k] of DOMAINS) {
  if (!views[k]) issue("high", "missing-view", k);
  else {
    const htmlStr = views[k]();
    if (/undefined|\[object Object\]|\bNaN\b/.test(htmlStr)) {
      issue("high", "bad-interpolation", k);
    }
  }
}

const milexTopSum = MILEX_TOP.reduce((s, m) => s + m[1], 0);
if (milexTopSum > KPI.milexBillion) {
  issue("high", "milex-top-exceeds-global", `${milexTopSum} > ${KPI.milexBillion}`);
}

const order = { high: 0, med: 1, low: 2, info: 3 };
issues.sort((a, b) => order[a.sev] - order[b.sev]);

const high = issues.filter((i) => i.sev === "high");
console.log(JSON.stringify({ ok: high.length === 0, issues, kpi: {
  nuclearTotal: KPI.nuclearTotal,
  nuclearDeployed: KPI.nuclearDeployed,
  usMilexShare: KPI.usMilexShare,
  milexTopSum,
} }, null, 2));

process.exit(high.length ? 1 : 0);
