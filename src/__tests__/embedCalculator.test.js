// @vitest-environment jsdom
import { describe, it, expect, beforeAll, vi } from "vitest"
import { embedHtml, EMBED_SNIPPET } from "../../scripts/build-embed.mjs"
import { calcInterest, penalty } from "../utils"
import { getStatutoryRateFor } from "../constants"

// The embed is a separate, hand-written page. These hold it to the same
// figures as the app's own maths, and drive it the way a visitor would.
describe("embeddable calculator", () => {
  let doc, win

  beforeAll(() => {
    const html = embedHtml()
    const frame = document.createElement("iframe")
    document.body.appendChild(frame)
    win = frame.contentWindow
    win.fetch = vi.fn(() => Promise.reject(new Error("offline")))
    doc = win.document
    doc.open()
    doc.write(html)
    doc.close()
    // jsdom does not run inline scripts written this way; run it by hand.
    const script = html.match(/<script>([\s\S]*)<\/script>/)[1]
    win.eval(script)
  })

  const type = (id, value) => {
    const el = doc.getElementById(id)
    el.value = value
    el.dispatchEvent(new win.Event("input", { bubbles: true }))
  }

  it("shows nothing until both figures are entered", () => {
    expect(doc.getElementById("results").hidden).toBe(true)
    type("amount", "2150")
    expect(doc.getElementById("results").hidden).toBe(true)
    expect(doc.getElementById("empty").hidden).toBe(false)
  })

  it("shows the same totals as the main calculator", () => {
    type("amount", "2150")
    type("days", "45")
    const due = new Date(Date.now() - 45 * 86400000).toISOString().slice(0, 10)
    const interest = calcInterest(2150, 45, due)
    const total = 2150 + interest + penalty(2150)
    const gbp = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" })
    expect(doc.getElementById("results").hidden).toBe(false)
    expect(doc.getElementById("r-fixed").textContent).toBe("+ £70.00")
    expect(doc.getElementById("r-interest").textContent).toBe("+ " + gbp.format(interest))
    expect(doc.getElementById("r-total").textContent).toBe(gbp.format(total))
    expect(doc.getElementById("r-interest-label").textContent).toContain(`${getStatutoryRateFor(due)}%`)
    expect(doc.getElementById("more").href).toBe("https://hielda.com/calculator?amount=2150&days=45")
  })

  it.each([
    [500, 10], [999.99, 30], [1000, 30], [9999.99, 90], [10000, 200], [48000, 400], [1750, 2000],
  ])("matches the app for £%s at %s days", (amount, days) => {
    const today = Date.now()
    const due = new Date(today - days * 86400000).toISOString().slice(0, 10)
    const r = win.hieldaCalculate(amount, days, today)
    expect(r.interest).toBe(calcInterest(amount, days, due))
    expect(r.fixed).toBe(penalty(amount))
    expect(r.rate).toBe(getStatutoryRateFor(due))
  })

  it("carries no trackers and is kept out of search results", () => {
    const html = embedHtml()
    expect(html).toContain('<meta name="robots" content="noindex"')
    expect(html).not.toMatch(/posthog|googletagmanager|google-analytics|fonts\.googleapis/i)
    expect(html).not.toMatch(/document\.cookie|localStorage/)
  })

  it("the snippet frames the embed and links to the calculator outside the frame", () => {
    expect(EMBED_SNIPPET).toContain('src="https://hielda.com/embed/calculator"')
    expect(EMBED_SNIPPET).toMatch(/<\/iframe>\s*<p[^>]*>.*<a href="https:\/\/hielda\.com\/calculator">Hielda<\/a>/)
  })
})
