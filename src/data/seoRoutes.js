// The one list of public marketing routes and their <head> metadata.
//
// Used twice, and it matters that it's the same list:
//  - scripts/prerender.mjs bakes each entry into its static HTML file at
//    build time, which is what a crawler's first fetch sees;
//  - App.jsx applies the same title/description on client-side navigation.
//
// Before this file existed App.jsx kept its own three-route copy with a
// fallback to the home page's title, so once JS ran every guide, /how and
// the letter generator were retitled as the home page — and Google renders
// JS. Keep both readers pointed here.

// Extension required: scripts/prerender.mjs imports this under plain Node.
import { LANDING_FAQS } from "./faqs.js"
import { FILM_TV_FAQS } from "./filmTvFaqs.js"

const SITE = "https://hielda.com"

export const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: LANDING_FAQS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
}

export const WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Hielda",
  url: SITE,
  inLanguage: "en-GB",
  publisher: { "@type": "Organization", name: "Hielda", url: SITE },
}

export const HOWTO_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to chase late invoices automatically and claim statutory interest",
  description:
    "How to use Hielda to chase late-paying clients and enforce statutory interest plus the fixed debt recovery cost under the UK Late Payment of Commercial Debts (Interest) Act 1998.",
  step: [
    { "@type": "HowToStep", position: 1, name: "Create the invoice in Hielda", text: "Add the client and the work you've done. Hielda generates a professional invoice with payment details, a due date, and the legal basis for late charges." },
    { "@type": "HowToStep", position: 2, name: "Hielda monitors the due date", text: "If the invoice is paid on time, nothing happens. If the due date passes without payment, Hielda begins chasing automatically." },
    { "@type": "HowToStep", position: 3, name: "Friendly reminders go out before due", text: "Five days and one day before the invoice is due, Hielda sends polite reminders to the client so the payment isn't forgotten." },
    { "@type": "HowToStep", position: 4, name: "Statutory charges are added once overdue", text: "From day one overdue, Hielda adds 8% above Bank of England base rate interest plus the fixed debt recovery cost (£40 / £70 / £100 depending on invoice value), as set out in the Late Payment of Commercial Debts (Interest) Act 1998." },
    { "@type": "HowToStep", position: 5, name: "Escalating chases continue until paid", text: "If the invoice still isn't paid, Hielda escalates from chase to final notice over the first 30 days, then sends monthly formal reminders and drafts a Letter Before Action when you choose. You're BCC'd on every email." },
  ],
}

// The facts on /about as structured data, so a search engine or AI
// assistant can read who makes Hielda and what it costs without parsing
// prose. Mirrors FACTS in src/components/About.jsx; change both together.
export const ABOUT_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: `${SITE}/about`,
  name: "About Hielda",
  inLanguage: "en-GB",
  mainEntity: {
    "@type": "Organization",
    name: "Hielda",
    url: SITE,
    logo: `${SITE}/logo-square-512.png`,
    description:
      "Hielda chases late invoices for UK freelancers and small businesses and adds the statutory interest and fixed recovery sum allowed by the Late Payment of Commercial Debts (Interest) Act 1998.",
    foundingDate: "2026",
    founder: { "@type": "Person", name: "Reuben Williams", description: "Freelancer working in entertainment" },
    areaServed: { "@type": "Country", name: "United Kingdom" },
    email: "support@hielda.com",
    makesOffer: [
      { "@type": "Offer", name: "Hielda monthly", price: "3.99", priceCurrency: "GBP", description: "Billed monthly after a six-week free trial, no card required" },
      { "@type": "Offer", name: "Hielda annual", price: "34.99", priceCurrency: "GBP", description: "Billed yearly after a six-week free trial, no card required" },
    ],
  },
}

// Titles stay under 60 characters so results pages don't truncate them.
export const SEO_ROUTES = [
  {
    path: "/",
    file: "index.html",
    // WebSite + FAQ on the home page; Organization/SoftwareApplication live in index.html.

    title: "Late Payment Chasing for UK Freelancers — Hielda",
    description:
      "Hielda chases late invoices for UK freelancers and SMEs and adds the statutory interest and fixed recovery fee the Late Payment Act allows. Free 6-week trial.",
    extraSchemas: [WEBSITE_SCHEMA, FAQ_SCHEMA],
  },
  {
    path: "/calculator",
    file: "calculator.html",
    title: "Late Payment of Commercial Debts Act 1998 Calculator (UK) — Hielda",
    description:
      "Free UK late payment interest calculator under the Late Payment of Commercial Debts (Interest) Act 1998: 8% above base rate plus the £40–£100 fixed fee.",
    ogImage: `${SITE}/og/calculator.png`,
  },
  {
    path: "/late-payment-letter-template",
    file: "late-payment-letter-template.html",
    // "template" leads: it is the word in the URL and in almost every query
    // Search Console shows for this page ("generator" appears in none).
    title: "Late Payment Letter Template UK (Free Generator) — Hielda",
    description:
      "Free UK late payment letter template: enter your invoice and get a formal demand citing the Late Payment Act 1998, with interest and recovery costs worked out.",
    ogImage: `${SITE}/og/late-payment-letter-template.png`,
  },
  {
    path: "/late-payment-interest-rate",
    file: "late-payment-interest-rate.html",
    title: "Late Payment Interest Rate UK (Current Statutory Rate) — Hielda",
    description:
      "The current statutory late payment interest rate for UK invoices: 8% over the Bank of England base rate, how the reference rate is fixed, and what it adds per day.",
    ogImage: `${SITE}/og/calculator.png`,
  },
  {
    path: "/free-invoice-template-uk",
    file: "free-invoice-template-uk.html",
    title: "Free UK Invoice Template (PDF) with Late Payment Terms — Hielda",
    description:
      "Free invoice template for UK freelancers and small businesses. Fill in, download as PDF. VAT option, bank details and the statutory late payment clause built in.",
    ogImage: `${SITE}/og/calculator.png`,
  },
  {
    path: "/film-tv-freelancers",
    file: "film-tv-freelancers.html",
    title: "Late Payment Help for Film & TV Freelancers — Hielda",
    description:
      "Film and TV run on freelancers, yet payments are too often late. Hielda chases your invoices and adds the interest and late fees UK law allows. Free trial.",
    ogImage: `${SITE}/og/film-tv-freelancers.png`,
    extraSchemas: [{
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FILM_TV_FAQS.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    }],
  },
  {
    path: "/how",
    file: "how.html",
    title: "How Hielda Works — Automatic Late Payment Chasing",
    description:
      "How Hielda chases late invoices automatically: escalating, legally backed reminders, statutory charges applied, and a Letter Before Action at 30 days.",
    extraSchemas: [HOWTO_SCHEMA],
  },
  {
    path: "/about",
    file: "about.html",
    title: "About Hielda — Why I Built It, What It Does, What It Costs",
    description:
      "Hielda was built by Reuben Williams, a UK freelancer sick of big companies paying late. It chases your invoices and adds the interest the law allows. £3.99 a month.",
    extraSchemas: [ABOUT_SCHEMA],
  },
  {
    path: "/privacy",
    file: "privacy.html",
    title: "Privacy Policy — Hielda",
    description:
      "Hielda privacy policy: how we collect, use, and protect data for UK freelancers and SMEs using the platform.",
  },
  {
    path: "/terms",
    file: "terms.html",
    title: "Terms of Service — Hielda",
    description:
      "The terms on which Hielda provides invoice chasing and late payment enforcement to UK freelancers and small businesses.",
  },
  {
    path: "/auth",
    // No static file: /auth is app, not marketing, and stays out of the sitemap.
    title: "Start Free Trial — Hielda",
    description:
      "6-week free trial, no credit card required. Automatic invoice chasing and late payment enforcement for UK freelancers.",
  },
  {
    path: "/guides",
    file: "guides.html",
    title: "Guides for UK freelancers and SMEs — Hielda",
    description:
      "Plain-English explainers, free tools, and templates for getting paid on time and enforcing what you're owed under UK late payment law.",
    ogImage: `${SITE}/og/guides.png`,
  },
  {
    path: "/guides/late-payment-act-1998-explained",
    datePublished: "2026-05-18",
    file: "guides-late-payment-act-1998-explained.html",
    title: "Late Payment Act 1998 explained for freelancers — Hielda",
    description:
      "Plain-English guide to the UK statute that gives every business the right to charge statutory interest and a fixed debt recovery cost on overdue B2B invoices.",
    ogImage: `${SITE}/og/guide-late-payment-act.png`,
  },
  {
    path: "/guides/how-to-chase-late-invoices",
    datePublished: "2026-05-18",
    file: "guides-how-to-chase-late-invoices.html",
    title: "How to chase a late payment politely (UK): emails to send — Hielda",
    description:
      "How to chase an overdue invoice tactfully: four emails to copy, from a reminder before the due date to a final notice, and when to send each one.",
    ogImage: `${SITE}/og/guide-how-to-chase.png`,
  },
  {
    path: "/guides/client-not-paying-invoice",
    datePublished: "2026-06-11",
    file: "guides-client-not-paying-invoice.html",
    title: "Client paying late or not paying? What to do (UK) — Hielda",
    description:
      "What to do when a client pays late or won't pay an invoice: polite chases, statutory charges, a Letter Before Action, court, and the mistakes to avoid.",
    ogImage: `${SITE}/og/guide-client-not-paying.png`,
  },
  {
    path: "/guides/letter-before-action",
    datePublished: "2026-06-11",
    file: "guides-letter-before-action.html",
    title: "Letter Before Action for an unpaid invoice (UK) — Hielda",
    description:
      "How to write and send a Letter Before Action for an unpaid invoice in the UK: what it must say, the 14- or 30-day deadline, and why it usually gets paid.",
    ogImage: `${SITE}/og/guide-letter-before-action.png`,
  },
  {
    path: "/guides/small-claims-court-unpaid-invoice",
    datePublished: "2026-06-11",
    file: "guides-small-claims-court-unpaid-invoice.html",
    title: "Small claims court for an unpaid invoice — Hielda",
    description:
      "Money Claim Online for an unpaid invoice: when court is worth it, current fees, what to write, what happens after filing, and enforcement if they don't pay.",
    ogImage: `${SITE}/og/guide-small-claims.png`,
  },
  {
    path: "/guides/how-much-interest-late-invoice",
    datePublished: "2026-06-11",
    file: "guides-how-much-interest-late-invoice.html",
    title: "How much interest on a late invoice in the UK? — Hielda",
    description:
      "The UK statutory rate is 8% above base rate, accruing daily, plus a £40–£100 fixed recovery cost. The formula, worked examples, and how to claim it.",
    ogImage: `${SITE}/og/guide-how-much-interest.png`,
  },
  {
    path: "/guides/invoice-payment-terms-uk",
    datePublished: "2026-06-11",
    file: "guides-invoice-payment-terms-uk.html",
    title: "Invoice payment terms for UK freelancers — Hielda",
    description:
      "What payment terms UK freelancers should use, the 30-day legal default, the 60-day cap on B2B terms, and how to state terms so they actually stick.",
    ogImage: `${SITE}/og/guide-payment-terms.png`,
  },
  {
    path: "/guides/hielda-vs-chaser",
    datePublished: "2026-10-20",
    file: "guides-hielda-vs-chaser.html",
    title: "Hielda vs Chaser: invoice chasing for freelancers vs finance teams — Hielda",
    description:
      "Hielda and Chaser compared: price (£3.99 vs from £199 a month), who each is built for, statutory interest, integrations, and how to choose.",
    ogImage: `${SITE}/og/guide-hielda-vs-chaser.png`,
  },
  {
    path: "/guides/hielda-vs-debt-collection-agency",
    datePublished: "2026-10-20",
    file: "guides-hielda-vs-debt-collection-agency.html",
    title: "Hielda vs a Debt Collection Agency: cost and powers compared — Hielda",
    description:
      "Debt collection agencies take 8–20% of what they recover and arrive late. Hielda chases from day one for £3.99 a month and adds the statutory charges. Compared.",
    ogImage: `${SITE}/og/guide-hielda-vs-debt-collection.png`,
  },
  {
    path: "/guides/hielda-vs-doing-it-yourself",
    datePublished: "2026-10-20",
    file: "guides-hielda-vs-doing-it-yourself.html",
    title: "Hielda vs Chasing Invoices Yourself: what £3.99 a month buys — Hielda",
    description:
      "Chasing late invoices yourself is free but takes hours and nerve. What a proper sequence involves, what Hielda automates, and when DIY is still right.",
    ogImage: `${SITE}/og/guide-hielda-vs-diy.png`,
  },
  {
    path: "/guides/hielda-vs-xero-invoice-reminders",
    datePublished: "2026-10-20",
    file: "guides-hielda-vs-xero-invoice-reminders.html",
    title: "Hielda vs Xero, QuickBooks & FreeAgent Invoice Reminders — Hielda",
    description:
      "Accounting software reminders nudge; they don't add statutory interest or escalate. What Xero, QuickBooks and FreeAgent reminders do, and when to add Hielda.",
    ogImage: `${SITE}/og/guide-hielda-vs-xero.png`,
  },
  {
    path: "/guides/debt-collection-agency-vs-diy",
    datePublished: "2026-06-11",
    file: "guides-debt-collection-agency-vs-diy.html",
    title: "Debt collection agency vs DIY for unpaid invoices — Hielda",
    description:
      "Chasing an unpaid invoice yourself, a debt collection agency, a solicitor, or automation: fees, speed and trade-offs compared for UK freelancers.",
    ogImage: `${SITE}/og/guide-debt-collection-agency.png`,
  },
  {
    path: "/guides/freelancer-rights-late-payment",
    datePublished: "2026-06-11",
    file: "guides-freelancer-rights-late-payment.html",
    title: "Late payment rights for UK freelancers: what you can claim — Hielda",
    description:
      "Late payment as a freelancer: UK law gives you statutory interest, a fixed fee per invoice, six years to claim and court access without a solicitor.",
    ogImage: `${SITE}/og/guide-freelancer-rights.png`,
  },
  // Letter template library (Nov 2026). Search Console showed impressions
  // for "final demand letter", "chasing letter", "90 days past due letter"
  // and similar, all landing on the single generator page at position 60+.
  // Each gets its own page with the full letter text in the HTML.
  {
    path: "/guides/payment-reminder-letter-template",
    datePublished: "2026-11-16",
    file: "guides-payment-reminder-letter-template.html",
    title: "Payment Reminder Letter Templates (UK, Free) — Hielda",
    description:
      "Three free payment reminder letters to copy: a polite first chasing letter, a firmer second reminder citing the Late Payment Act, and a note to accounts.",
    ogImage: `${SITE}/og/guide-payment-reminder.png`,
  },
  {
    path: "/guides/final-demand-letter-template",
    datePublished: "2026-11-16",
    file: "guides-final-demand-letter-template.html",
    title: "Final Demand Letter Template UK (Free) — Hielda",
    description:
      "Free UK final demand letter template with statutory interest and recovery costs set out, plus a strong but civil version. What to include and what comes next.",
    ogImage: `${SITE}/og/guide-final-demand.png`,
  },
  {
    path: "/guides/overdue-invoice-letter-templates",
    datePublished: "2026-11-16",
    file: "guides-overdue-invoice-letter-templates.html",
    title: "Overdue Invoice Letters: 30, 60 & 90 Days (UK) — Hielda",
    description:
      "Free overdue invoice letter templates for 30, 60 and 90 days past due: statutory charges, last notice before legal action, and a letter before claim.",
    ogImage: `${SITE}/og/guide-overdue-letters.png`,
  },
  {
    // French-language page: English reminder letters explained in French.
    // `lang` makes the prerender set <html lang> for this file.
    path: "/guides/lettre-relance-facture-impayee-anglais",
    datePublished: "2026-11-16",
    lang: "fr",
    file: "guides-lettre-relance-facture-impayee-anglais.html",
    title: "Lettre de relance facture impayée en anglais : modèles — Hielda",
    description:
      "Trois modèles gratuits de lettre de relance pour facture impayée en anglais, du rappel courtois à la mise en demeure, avec traduction française et vocabulaire.",
    ogImage: `${SITE}/og/guide-lettre-relance.png`,
  },
  // Film & TV guides, linked from /film-tv-freelancers.
  {
    path: "/guides/production-company-not-paying-invoice",
    datePublished: "2026-11-16",
    file: "guides-production-company-not-paying-invoice.html",
    title: "Production Company Not Paying Your Invoice? — Hielda",
    description:
      "What film and TV freelancers can do when a production company pays late: who to chase, what to check on Companies House, and the interest the law adds.",
    ogImage: `${SITE}/og/guide-production-not-paying.png`,
  },
  {
    path: "/guides/film-tv-invoice-payment-terms",
    datePublished: "2026-11-16",
    file: "guides-film-tv-invoice-payment-terms.html",
    title: "Film & TV Crew Invoices: Payment Terms & POs — Hielda",
    description:
      "What film and TV crew should agree before day one and put on the invoice: payment terms, PO numbers, the right company name, and a late payment clause.",
    ogImage: `${SITE}/og/guide-film-tv-invoicing.png`,
  },
]

export const seoForPath = (pathname) => SEO_ROUTES.find((r) => r.path === pathname) || null

/** BreadcrumbList for a route: Home › (Guides ›) Page. The guides render
 *  their own inside GuideLayout; prerender adds this for everything else. */
export const breadcrumbSchema = (route) => {
  const items = [{ name: "Home", item: SITE + "/" }]
  if (route.path.startsWith("/guides/")) items.push({ name: "Guides", item: SITE + "/guides" })
  items.push({ name: route.title.replace(/\s+[—-]\s+Hielda$/, ""), item: SITE + route.path })
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: it.item })),
  }
}
