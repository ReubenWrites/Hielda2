import { getRate, courtFee } from "../../constants"
import GuideLayout from "./GuideLayout"
import LetterBlock from "./LetterBlock"
import s from "./guides.module.css"

const TITLE = "How to chase a late payment politely: what to say and when (UK)"
const LEDE = "The tactful way to chase a late payment is to start early, keep each message short and specific, and let the wording get firmer while your tone stays level. Below are the emails to send at each stage, from a reminder before the due date to a final notice, with the timing that gets invoices paid without souring the relationship."
const CANONICAL = "/guides/how-to-chase-late-invoices"

const BEFORE_DUE = `Subject: Invoice [number] due on [date]

Hi [Name],

A quick note that invoice [number] for £[amount] is due on [date]. I've attached it again so it's to hand.

If you need anything from me to get it through, a PO number or a different address for accounts, just say.

Thanks,
[Your name]`

const FIRST_CHASE = `Subject: Invoice [number], due [date]

Hi [Name],

Invoice [number] for £[amount] was due on [date] and I can't see the payment yet. Could you let me know when it's scheduled? If it has already gone, thank you, and please ignore this.

I've attached the invoice again. The bank details are on it.

Thanks,
[Your name]`

const SECOND_CHASE = `Subject: Invoice [number], now [X] days overdue

Hi [Name],

I'm following up on invoice [number] for £[amount], which was due on [date] and is now [X] days overdue.

As it's a business invoice, statutory interest and a fixed recovery fee apply under the Late Payment of Commercial Debts (Interest) Act 1998. As of today that comes to £[interest] in interest and £[40 / 70 / 100] in fixed costs, so the amount owed is £[total].

If the original £[amount] reaches me by [date, 7 days from now] I'm happy to leave the charges aside. Could you confirm a payment date?

Thanks,
[Your name]`

const FINAL_NOTICE = `Subject: Final notice: invoice [number]

Dear [Name],

Invoice [number] for £[amount] was due on [date] and remains unpaid after my reminders of [dates].

With statutory interest and the fixed recovery cost under the Late Payment of Commercial Debts (Interest) Act 1998, the amount owed is now £[total]. Interest continues to accrue daily.

Please pay in full by [date, 7 days from now]. If I haven't received payment or heard from you by then, my next step is a formal Letter Before Action.

I'd much rather resolve this directly. If there is a problem with the invoice or with paying it, tell me this week and we can agree a way forward.

Yours sincerely,
[Your name]`

const FAQS = [
  {
    q: "How do you politely ask for an overdue payment?",
    a: "State the invoice number, the amount and the date it was due, ask when payment is scheduled, and attach the invoice again. Assume an oversight, not bad faith. Keep it to three or four sentences and leave out apologies and explanations of why you need the money. A clear, brief request reads as professional; a long, apologetic one reads as optional.",
  },
  {
    q: "How long should I wait before chasing a late invoice?",
    a: "Don't wait. Send a friendly reminder a few days before the due date, and follow up the day after it passes. Chasing early is more polite than chasing late: a note on day one is routine admin, while a first message after six weeks of silence arrives with built-up frustration.",
  },
  {
    q: "Is it rude to chase an invoice the day after it's due?",
    a: "No. Accounts departments receive due-date reminders all the time and treat them as normal. The due date was agreed in advance, so asking about it the next day is simply keeping to the terms. What comes across as rude is tone (accusation, sarcasm, capital letters), not timing.",
  },
  {
    q: "Should I be polite or firm when chasing?",
    a: "Both. Polite describes your tone and firm describes the content, so they don't conflict. The first one or two messages assume an admin slip. After that the content should state the amount owed including statutory interest and the fixed recovery cost, give a date, and say what happens next, all in the same calm tone.",
  },
  {
    q: "Can I charge late fees without annoying the client?",
    a: "Yes, if you present them as what the law provides and not as a punishment. Under the Late Payment of Commercial Debts (Interest) Act 1998 you can charge statutory interest (8% above the Bank of England base rate, currently " + getRate() + "% a year) plus a fixed sum of £40, £70 or £100 on any overdue business invoice, with no contract clause needed. Many freelancers mention the charges in the second chase and offer to waive them if the original amount is paid within a week.",
  },
  {
    q: "What if my client says they can't pay?",
    a: "Get the conversation into writing. If they genuinely can't pay right now, offer a written payment plan with dates. If they're deflecting, the written record helps if you later need to escalate. Either way, don't rely on verbal promises.",
  },
  {
    q: "When should I escalate to formal recovery?",
    a: "If the invoice is more than 30 days overdue and the client has ignored your chases or broken promises to pay, it's reasonable to send a Letter Before Action. If that goes unanswered, you can issue a claim online through Money Claim Online, use a debt recovery agency, or instruct a solicitor. Most invoices are paid before that point.",
  },
]

export default function HowToChaseLateInvoices({ onBack, onGetStarted }) {
  const EXAMPLE_INTEREST = Math.round(4500 * (getRate() / 100) * (21 / 365) * 100) / 100
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: TITLE,
        description: LEDE,
        url: `https://hielda.com${CANONICAL}`,
        mainEntityOfPage: `https://hielda.com${CANONICAL}`,
        author: { "@type": "Organization", name: "Hielda", url: "https://hielda.com" },
        publisher: { "@type": "Organization", name: "Hielda", url: "https://hielda.com" },
        inLanguage: "en-GB",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://hielda.com/" },
          { "@type": "ListItem", position: 2, name: "Guides", item: "https://hielda.com/guides" },
          { "@type": "ListItem", position: 3, name: TITLE, item: `https://hielda.com${CANONICAL}` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: typeof a === "string" ? a : "See guide for details." },
        })),
      },
    ],
  }

  return (
    <GuideLayout
      title={TITLE}
      lede={LEDE}
      canonicalPath={CANONICAL}
      onBack={onBack}
      onGetStarted={onGetStarted}
      faqs={FAQS}
      schema={schema}
      related={[
        { href: "/guides/late-payment-act-1998-explained", title: "The Late Payment Act 1998 — explained", desc: "The UK statute that gives you the right to charge interest and a fixed sum on overdue invoices." },
        { href: "/calculator", title: "Late payment interest calculator", desc: "Work out exactly what you're owed in interest and the fixed debt recovery cost." },
        { href: "/guides/payment-reminder-letter-template", title: "Payment reminder letter templates", desc: "The same stages as formal letters, to copy and send." },
        { href: "/late-payment-letter-template", title: "Free demand letter generator", desc: "A ready-to-send letter for invoices that aren't responding to gentle chases." },
      ]}
    >
      <h2>The short version</h2>
      <ul>
        <li><strong>Chase early.</strong> A reminder before the due date and a note the day after are routine. A first message six weeks late is awkward for everyone.</li>
        <li><strong>Be specific.</strong> Invoice number, amount, due date, and one question: when will it be paid?</li>
        <li><strong>Keep it short.</strong> Three or four sentences. No apology and no explanation of why you need the money.</li>
        <li><strong>Make it easy.</strong> Attach the invoice every time, with bank details on it.</li>
        <li><strong>Let the content get firmer, not the tone.</strong> Later messages state what the law adds and what happens next, in the same level voice.</li>
      </ul>

      <h2>Why polite chasing works better than waiting</h2>
      <p>
        Most late payment is not a decision. The invoice is sitting in an approval queue, missing a PO number, or addressed to someone who has left. A short, clear reminder fixes that. Silence does not, and the longer an invoice sits the harder it becomes to raise without it feeling like a confrontation.
      </p>
      <p>
        So the tactful approach and the effective approach are the same one: say something early, in plain words, and keep saying it at sensible intervals.
      </p>

      <h2>What to send, stage by stage</h2>
      <p>
        Four emails cover almost every late invoice. Copy them, fill in the square brackets, and attach the invoice each time. If you'd prefer formal letters, there are <a href="/guides/payment-reminder-letter-template">payment reminder letter templates</a> and <a href="/guides/overdue-invoice-letter-templates">letters for 30, 60 and 90 days overdue</a>.
      </p>

      <h3>1. Before it's due (3 to 5 days ahead)</h3>
      <p>
        Tone: helpful. The aim is to put the invoice back in front of whoever approves payments, so it makes the next payment run.
      </p>
      <LetterBlock
        id="chase-before-due"
        title="Reminder before the due date"
        text={BEFORE_DUE}
        copyLabel="Copy email"
        note="Worth sending even to good payers. It prevents more late payment than any email sent afterwards."
      />

      <h3>2. First chase (1 to 3 days overdue)</h3>
      <p>
        Tone: friendly and factual. Assume it was missed. Ask one question, which is when it will be paid.
      </p>
      <LetterBlock
        id="chase-first"
        title="First chase, just overdue"
        text={FIRST_CHASE}
        copyLabel="Copy email"
        note="If your contact isn't the person who pays, ask them for the accounts address and copy it in from here on."
      />

      <h3>3. Second chase (7 to 14 days overdue)</h3>
      <p>
        Tone: the same, with more in it. This is where you mention what the law adds. Stating it plainly, as a fact about business invoices, is not aggressive. Offering to set the charges aside for prompt payment keeps the door open.
      </p>
      <LetterBlock
        id="chase-second"
        title="Second chase, with statutory charges"
        text={SECOND_CHASE}
        copyLabel="Copy email"
        note="Work out the figures with the calculator linked below. Only offer to waive the charges if you mean it."
      />
      <div className={s.callout}>
        <p>
          <strong>Why this one works.</strong> Many clients have never had interest applied to an overdue invoice. Seeing a figure that grows each day gives accounts a reason to move yours up the queue. The <a href="/calculator">late payment calculator</a> gives you the numbers. The Act covers business customers only, so leave that paragraph out if you're invoicing a private individual.
        </p>
      </div>

      <h3>4. Final notice (around 30 days overdue)</h3>
      <p>
        Tone: formal and calm. Say what is owed, set a date, and say what comes next. Still leave room for them to explain a genuine problem.
      </p>
      <LetterBlock
        id="chase-final"
        title="Final notice before a Letter Before Action"
        text={FINAL_NOTICE}
        copyLabel="Copy email"
        note="Send it to your contact and to accounts. If there is a finance director, copy them in."
      />

      <h2>Wording that keeps it polite</h2>
      <table className={s.cmp}>
        <thead>
          <tr><th>Instead of</th><th>Write</th></tr>
        </thead>
        <tbody>
          <tr><td>"Sorry to bother you about this again"</td><td>"I'm following up on invoice 204"</td></tr>
          <tr><td>"You still haven't paid me"</td><td>"Invoice 204 is now 14 days overdue"</td></tr>
          <tr><td>"I really need this money"</td><td>"Could you confirm a payment date?"</td></tr>
          <tr><td>"If it's not too much trouble"</td><td>"Please pay by Friday 12th"</td></tr>
          <tr><td>"I'll have to take this further"</td><td>"My next step is a Letter Before Action"</td></tr>
        </tbody>
      </table>
      <p>
        The pattern: describe the invoice, not the person. Facts about a document (its number, its date, the amount) are hard to take personally. Statements about someone's behaviour are easy to.
      </p>

      <h2>If emails aren't getting an answer</h2>
      <ul>
        <li><strong>Find the right person.</strong> Ask your contact who processes supplier payments and write to them directly. Your contact often cannot pay you, however willing.</li>
        <li><strong>Ask what's missing.</strong> A PO number, a supplier form or a new-vendor setup holds up more invoices than unwillingness does.</li>
        <li><strong>Phone once.</strong> A two-minute call to accounts ("I'm checking invoice 204 is on your system and when it's due to be paid") often does more than three emails. Follow it with a one-line email confirming what was said.</li>
        <li><strong>Keep everything in writing.</strong> If it ever reaches a formal stage, your reminders are the record that you asked reasonably.</li>
      </ul>

      <h2>When polite has run its course</h2>
      <p>
        If the final notice passes without payment, the next step is a <a href="/guides/letter-before-action">Letter Before Action</a>, the standard formal letter that comes before a court claim. It is often enough on its own. After that you have three options:
      </p>
      <ul>
        <li><strong>Money Claim Online.</strong> You can issue a claim yourself through gov.uk for debts up to £100,000. The court fee depends on the amount: £{courtFee(1000)} for a £1,000 claim and £{courtFee(5000)} for £5,000 at the time of writing (check gov.uk for current fees), and it is added to what the client owes. See the <a href="/guides/small-claims-court-unpaid-invoice">small claims guide</a>.</li>
        <li><strong>A debt recovery agency.</strong> Typically 10 to 20% of what they recover. Useful if you'd rather not handle the paperwork.</li>
        <li><strong>A solicitor.</strong> The most expensive route, appropriate for larger debts or where the client disputes the work.</li>
      </ul>

      <h2>Will chasing damage the relationship?</h2>
      <p>
        Rarely, if it's done the way described here. What does damage relationships is:
      </p>
      <ul>
        <li>Chasing emotionally or accusingly</li>
        <li>Saying nothing for weeks, then sending an angry email</li>
        <li>Raising it at the start of every meeting</li>
        <li>Discounting your fee to make the problem go away</li>
      </ul>
      <p>
        A series of clear, level emails that read as if they came from an accounts department does not. That is also why some freelancers hand the chasing to someone else, so the reminders are impersonal and they stay the friendly contact.
      </p>

      <h2>A worked example</h2>
      <div className={s.workedExample}>
        <h3>£4,500 invoice, paid 21 days late</h3>
        <p style={{ fontSize: 14, lineHeight: 1.7, margin: "12px 0" }}>
          Say a freelance designer invoices an agency £4,500 on 30-day terms and it goes unpaid. She sends the first chase the day after the due date, the second at day 10 with the statutory charges set out, and the agency pays on day 21.
        </p>
        <table>
          <tbody>
            <tr><td>Original invoice</td><td>£4,500.00</td></tr>
            <tr><td>Fixed debt recovery cost (£1,000 to £9,999.99 tier)</td><td>+ £70.00</td></tr>
            <tr><td>Interest (21 days at {getRate()}% a year)</td><td>+ £{EXAMPLE_INTEREST.toFixed(2)}</td></tr>
            <tr><td><strong>Owed on day 21</strong></td><td>£{(4570 + EXAMPLE_INTEREST).toFixed(2)}</td></tr>
          </tbody>
        </table>
        <p style={{ fontSize: 13, color: "#64748b", margin: 0 }}>
          Whether she collects the extra or waives it for prompt payment is her choice. Either way the agency has a reason to pay, and a reason to pay on time next month.
        </p>
      </div>

      <h2>Doing this without writing every email</h2>
      <p>
        The hard part of polite chasing is not the wording. It is sending the next message on time, every time, when you would rather be doing the work. Reminders that go out late or not at all are the usual reason an invoice drifts to 60 days.
      </p>
      <p>
        Anything that takes you out of the loop helps: a bookkeeper, a virtual assistant, or a tool. Hielda is one option. It sends the reminders before the due date, chases on a schedule once the invoice is overdue, works out the interest and the fixed cost to the day, and drafts the Letter Before Action if it gets that far. You approve what goes out and are copied on every email.
      </p>
    </GuideLayout>
  )
}
