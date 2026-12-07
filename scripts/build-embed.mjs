// Post-build step: write dist/embed/calculator.html, the late payment
// calculator other sites can put in an <iframe>.
//
// It is one self-contained file on purpose: no app bundle, no fonts from
// a third party, no analytics and no cookies, so a union, accountant or
// blogger can embed it without adding anything to their own privacy
// notice. The only request it makes is to /api/boe-rate on this origin,
// for base-rate changes newer than this build.
//
// The rate rules are not re-implemented here. The source of
// api/_baseRates.js is inlined as-is, so the embed charges exactly what
// the app and the main /calculator charge (src/__tests__/embedCalculator
// .test.js holds it to that).

import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

function rateModuleSource() {
  const src = fs.readFileSync(path.join(ROOT, "api/_baseRates.js"), "utf-8")
  // Plain script, not a module: drop the export keywords, keep the code.
  return src.replace(/^export /gm, "")
}

const CSS = `
*{box-sizing:border-box}
html,body{margin:0;padding:0;background:transparent}
body{font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#18222f;font-size:15px;line-height:1.45}
.card{background:#fff;border:1px solid #dce1e8;border-radius:14px;padding:20px;max-width:480px;margin:0 auto}
h1{font-size:17px;font-weight:700;margin:0 0 4px;letter-spacing:-.01em}
.sub{font-size:13px;color:#5b6676;margin:0 0 16px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
@media (max-width:340px){.grid{grid-template-columns:1fr}}
label{display:block;font-size:12px;font-weight:600;color:#5b6676;margin-bottom:5px}
.field{display:flex;align-items:center;border:1px solid #c9d0da;border-radius:9px;background:#fff;padding:0 10px}
.field:focus-within{border-color:#1e5fa0;box-shadow:0 0 0 3px rgba(30,95,160,.15)}
.field span{color:#5b6676;margin-right:4px}
input{border:0;outline:0;font:inherit;font-size:16px;padding:10px 0;width:100%;background:transparent;color:inherit;font-variant-numeric:tabular-nums}
.rows{margin-top:16px;border-top:1px solid #e6eaf0}
.row{display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid #e6eaf0;font-size:14px}
.row span:last-child{font-variant-numeric:tabular-nums;white-space:nowrap}
.row.add span:last-child{color:#b45309}
.total{display:flex;justify-content:space-between;gap:12px;padding:12px 0 2px;font-weight:700;font-size:16px}
.total span:last-child{color:#1e5fa0;font-variant-numeric:tabular-nums}
.empty{margin-top:16px;padding:14px;border-radius:9px;background:#f4f6f9;color:#5b6676;font-size:13px;text-align:center}
.note{font-size:12px;color:#5b6676;margin:12px 0 0}
.note a{color:#1e5fa0;font-weight:600;text-decoration:none}
.note a:hover{text-decoration:underline}
[hidden]{display:none!important}
`

// Runs in the visitor's browser. Kept free of template-literal syntax so
// it can sit inside the one below without escaping.
function client() {
  var $ = function (id) { return document.getElementById(id) }
  var gbp = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" })
  var history = BASE_RATE_HISTORY

  function calculate(amount, days, today) {
    var due = new Date((today || Date.now()) - days * 86400000).toISOString().slice(0, 10)
    var rate = statutoryRateFor(due, history)
    var interest = Math.round(amount * (rate / 365 / 100) * days * 100) / 100
    var fixed = amount < 1000 ? 40 : amount < 10000 ? 70 : 100
    return { rate: rate, interest: interest, fixed: fixed, total: amount + interest + fixed }
  }
  window.hieldaCalculate = calculate

  function render() {
    var amount = parseFloat($("amount").value) || 0
    var days = parseInt($("days").value, 10) || 0
    var ok = amount > 0 && amount < 10000000 && days > 0 && days < 10000
    $("results").hidden = !ok
    $("empty").hidden = ok
    var link = "https://hielda.com/calculator"
    if (ok) {
      var r = calculate(amount, days)
      $("r-invoice").textContent = gbp.format(amount)
      $("r-fixed").textContent = "+ " + gbp.format(r.fixed)
      $("r-interest-label").textContent = "Interest (" + days + " days at " + r.rate + "% a year)"
      $("r-interest").textContent = "+ " + gbp.format(r.interest)
      $("r-total").textContent = gbp.format(r.total)
      link += "?amount=" + amount + "&days=" + days
    }
    $("more").href = link
    // Lets a host page size the frame to the content if it wants to.
    try { parent.postMessage({ hieldaCalculatorHeight: document.documentElement.scrollHeight }, "*") } catch (e) {}
  }

  $("amount").addEventListener("input", render)
  $("days").addEventListener("input", render)
  render()

  // Base-rate changes since this file was built.
  fetch("/api/boe-rate").then(function (r) { return r.ok ? r.json() : null }).then(function (d) {
    if (d && Array.isArray(d.history) && d.history.length >= history.length) { history = d.history; render() }
  }).catch(function () {})
}

export function embedHtml() {
  return `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex" />
<link rel="canonical" href="https://hielda.com/calculator" />
<title>UK late payment interest calculator</title>
<style>${CSS}</style>
</head>
<body>
<div class="card">
  <h1>Late payment interest calculator</h1>
  <p class="sub">What UK law adds to an overdue business invoice.</p>
  <div class="grid">
    <div>
      <label for="amount">Invoice amount</label>
      <div class="field"><span>£</span><input id="amount" type="number" inputmode="decimal" min="0" step="0.01" placeholder="0.00" /></div>
    </div>
    <div>
      <label for="days">Days overdue</label>
      <div class="field"><input id="days" type="number" inputmode="numeric" min="0" step="1" placeholder="e.g. 30" /></div>
    </div>
  </div>
  <div id="results" hidden>
    <div class="rows">
      <div class="row"><span>Original invoice</span><span id="r-invoice"></span></div>
      <div class="row add"><span>Fixed recovery cost</span><span id="r-fixed"></span></div>
      <div class="row add"><span id="r-interest-label">Interest</span><span id="r-interest"></span></div>
    </div>
    <div class="total"><span>Total owed</span><span id="r-total"></span></div>
  </div>
  <div id="empty" class="empty">Enter an amount and the days overdue.</div>
  <p class="note">Late Payment of Commercial Debts (Interest) Act 1998. Business invoices only. <a id="more" href="https://hielda.com/calculator" target="_blank" rel="noopener">Full calculator at Hielda</a></p>
</div>
<script>
${rateModuleSource()}
;(${client.toString()})()
</script>
</body>
</html>
`
}

export { EMBED_SNIPPET } from "../src/data/embedSnippet.js"

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const out = path.join(ROOT, "dist/embed")
  fs.mkdirSync(out, { recursive: true })
  fs.writeFileSync(path.join(out, "calculator.html"), embedHtml())
  console.log("embed: wrote dist/embed/calculator.html")
}
