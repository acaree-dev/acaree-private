import type { Post } from '@/lib/blog'

const post: Post = {
  slug: 'how-to-check-the-tech-of-your-portfolio',
  title: 'How to check the tech of your portfolio',
  description:
    'A plain-language technical due diligence checklist for investors and startup programs: what to ask for, how to score risk, and when to bring in an outside team.',
  category: 'For startup programs',
  publishedAt: '2026-12-22',
  intro: [
    {
      type: 'paragraph',
      text: 'You back founders, not code. But code is where some of your best investments quietly get stuck.',
    },
    {
      type: 'paragraph',
      text: 'A startup can look strong in a pitch and still have a weak tech base: code held by an old agency, bills that grow every month, or one developer who knows everything. These problems rarely show up in a monthly report. They show up when the product must grow, or when the next investor asks questions.',
    },
    {
      type: 'paragraph',
      text: 'This guide gives you a practical technical due diligence checklist for investors and startup programs. It shows what to ask each startup for, how to score the risk in plain words, and when to bring in an outside team. If you want the basics first, read [what technical due diligence checks](/blog/what-technical-due-diligence-checks).',
    },
  ],
  sections: [
    {
      id: 'short-answer',
      heading: 'The short answer',
      body: [
        {
          type: 'paragraph',
          text: 'You do not need to read code to judge the tech of a startup. You need three things: a short list of documents and access, a simple checklist, and one outside review for the startups that matter most.',
        },
        {
          type: 'paragraph',
          text: 'The goal is not to find a perfect product. No early product is perfect. The goal is to see the real risks before you invest, and to know what it will cost to fix them.',
        },
        {
          type: 'callout',
          title: 'What a technical due diligence checklist is for',
          text: 'It helps you compare startups in the same way, in plain words. It shows which tech is ready to grow, and which tech will need money and time before it is.',
        },
      ],
    },
    {
      id: 'what-to-ask-each-startup-for',
      heading: 'What to ask each startup for',
      body: [
        {
          type: 'paragraph',
          text: 'Start every review the same way. Ask each startup for:',
        },
        {
          type: 'list',
          items: [
            '**Repository access.** A read-only view of the code and its history. If the founder cannot give this, ask who holds the code.',
            '**A list of accounts and tools.** Where the product runs, who has access, and what each tool costs.',
            '**A short product map.** What the main parts of the product do and how they connect. One page is enough.',
            '**Running costs.** Cloud, AI, and software bills for recent months.',
            '**Product numbers.** Users, usage, uptime, and revenue, with the source of each number.',
            '**A list of people.** Who builds the product, who maintains it, and which outside suppliers are involved.',
          ],
        },
        {
          type: 'paragraph',
          text: 'If a startup cannot answer one of these, do not stop the review. Write it down. Missing information is a finding too.',
        },
      ],
    },
    {
      id: 'the-10-point-checklist',
      heading: 'The 10-point checklist',
      body: [
        {
          type: 'paragraph',
          text: 'Go through the same 10 points for every startup. For each point, write one line: what you saw, and why it matters.',
        },
        {
          type: 'list',
          ordered: true,
          start: 1,
          items: [
            '**Ownership.** Is the code in the company repository? Are the main accounts in the company name? Is the intellectual property in writing? Intellectual property means the legal right to own what was built.',
            '**Documentation.** Can a new developer set up and run the product from written notes? Is there a simple map of how it works?',
            '**Security basics.** Are there proper logins, limited access rights, and a record of who can see what?',
            '**Backups and recovery.** Are backups turned on? Has anyone tested that the product can be restored after a failure?',
            '**Running costs.** What does it cost to run each month? Which bills are high, and which are growing fastest?',
            '**AI and cloud spend.** Are AI tools and cloud servers capped? Is there a clear limit, or could one busy month cost a fortune?',
            '**Vendor lock-in.** Can the team leave its main suppliers, such as hosting, AI, or payments, if prices rise or terms change? Vendor lock-in means being tied to one supplier because moving is too hard or too costly.',
            '**Who knows the code.** Is one person the only one who understands how the product works? What happens if that person leaves?',
            '**Release process.** How are new versions tested and shipped? Can the team fix a serious bug on the same day?',
            '**Growth and compliance.** Can the product handle more users? Does it follow the rules for its data? For example, health products in the US must follow HIPAA, the law that protects patient health information.',
          ],
        },
        {
          type: 'paragraph',
          text: 'A single “no” is not a red flag on its own. A pattern of “no” answers, or one serious risk on ownership or security, is.',
        },
      ],
    },
    {
      id: 'how-to-score-the-risk',
      heading: 'How to score the risk in plain words',
      body: [
        {
          type: 'paragraph',
          text: 'Use three simple levels, so your investment team or board can read the result without tech knowledge:',
        },
        {
          type: 'list',
          items: [
            '**Low risk.** The code is owned by the company, the basics are in place, costs are known, and more than one person can work on the product. Move forward, and keep an eye on the usual points.',
            '**Medium risk.** The product works, but there are clear gaps: weak documentation, no tested backups, or costs that need watching. Ask the founder for a fix plan with dates and a price.',
            '**High risk.** Serious problems: code held by an outside agency, no one on the team can explain how the product runs, weak security around private data, or running costs out of control. Do not ignore this. It can delay the next round or lower the value of the company.',
          ],
        },
        {
          type: 'callout',
          title: 'One line per startup, please',
          text: 'Write the score, the top three risks, and the cost to fix each one. A clear half-page beats a long report nobody reads.',
        },
        {
          type: 'paragraph',
          text: 'Ask the founder to respond in writing. A founder who can explain the risks and give a plan is a better partner than one who says everything is fine.',
        },
      ],
    },
    {
      id: 'when-to-bring-in-an-outside-team',
      heading: 'When to bring in an outside team',
      body: [
        {
          type: 'paragraph',
          text: 'You can run this checklist yourself for early talks and small cheques. Bring in a senior outside team when:',
        },
        {
          type: 'list',
          items: [
            '**The cheque is large, or your stake is significant.**',
            '**The startup has a health, finance, or private-data product.** Rules like HIPAA raise the stakes, and mistakes are costly.',
            '**The founder cannot explain their own tech.** If nobody on the team can answer your questions, a deep review is needed.',
            '**A startup is preparing for its next round.** A check now helps the founder fix problems before the next investor sees them.',
            '**You want one clear view across a whole cohort.** In one program, we audited 13 startups, found agency dependency, vendor lock-in, unsustainable AI costs, and gaps in compliance, and saved over $225,000 in potential losses. We rebuilt 7 of the startups from the ground up. You can read the full story in [the TGO case study](/case-studies/tgo).',
          ],
        },
        {
          type: 'paragraph',
          text: 'An audit is one of our core [services](/services). We also offer partner models and ongoing support for cohorts, described on our [startup programs page](/startup-programs).',
        },
      ],
    },
    {
      id: 'what-a-good-audit-report-includes',
      heading: 'What a good audit report includes',
      body: [
        {
          type: 'paragraph',
          text: 'If you pay for an outside review, make sure you get a report you can act on. A good report has four parts:',
        },
        {
          type: 'list',
          items: [
            '**A plain-language summary.** What the product is, what is strong, and what is at risk, in words a non-technical reader can follow.',
            '**Risks ordered by urgency.** What must be fixed now, what should be fixed soon, and what can wait.',
            '**A price to fix each issue.** Not just a list of worries, but a clear number for each fix, so you can compare risk with cost.',
            '**A call to go through it.** A 60-minute call with the founder and your team, so everyone leaves with the same plan.',
          ],
        },
        {
          type: 'paragraph',
          text: 'At Acaree, a technical audit checks the code, the setup, and security, and includes all four parts above. Audits start at **$1,000**. The final price depends on the size of the product and how many startups we review. Like every build, the price is fixed before we start. You can see what is included on our [pricing page](/pricing).',
        },
        {
          type: 'paragraph',
          text: 'The work pays off later too. StockUp passed Series A technical due diligence after we fixed its weak points, without breaking a single release.',
        },
      ],
    },
    {
      id: 'next-step',
      heading: 'Next step',
      body: [
        {
          type: 'paragraph',
          text: 'If you have startups in your portfolio that need a review, or you want one clear check across a whole cohort, tell us about their stage and your timeline. We reply within 24 hours and give you one fixed quote for the audits.',
        },
      ],
    },
  ],
  cta: {
    title: 'Strengthen your portfolio before the next cheque.',
    body: 'Tell us about your program and the startups you back. We reply within 24 hours and give you one fixed quote for an audit.',
  },
}

export default post
