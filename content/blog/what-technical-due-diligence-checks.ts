import type { Post } from '@/lib/blog'

const post: Post = {
  slug: 'what-technical-due-diligence-checks',
  title: 'What technical due diligence checks',
  description:
    'What investors and startup programs check when they review your tech, the red flags they look for, and how to get ready before the review starts.',
  category: 'Investor readiness',
  publishedAt: '2026-12-19',
  intro: [
    {
      type: 'paragraph',
      text: 'You are close to a funding round, or a startup program is reviewing your company. Then someone says: “We need to do technical due diligence.” It sounds heavy. It sounds expensive. And nobody explains what it means.',
    },
    {
      type: 'paragraph',
      text: 'In plain words: technical due diligence is a check of the code and the tech team, usually before an investor pays. It tells the investor if the product is built to last, and if the claims in your pitch are true.',
    },
    {
      type: 'paragraph',
      text: 'This guide explains what a technical review checks, what red flags look like, and how to get ready before the review starts.',
    },
  ],
  sections: [
    {
      id: 'short-answer',
      heading: 'The short answer',
      body: [
        {
          type: 'paragraph',
          text: 'Technical due diligence is an outside check of your product and the people who run it. The reviewer looks at the code, the setup, the security, the costs, and the team. Then they give the investor a clear answer: is this tech safe to invest in?',
        },
        {
          type: 'paragraph',
          text: 'It is not a test you fail because of one small bug. It is a check of risk. A clean review builds trust and can speed up the deal. A poor review can delay the round, lower the price, or stop it.',
        },
        {
          type: 'paragraph',
          text: 'The good news: most problems are easier and cheaper to fix before the review than during it.',
        },
      ],
    },
    {
      id: 'what-gets-checked',
      heading: 'What gets checked',
      body: [
        {
          type: 'paragraph',
          text: 'The exact list depends on the investor and the product. But most reviews cover the same six areas:',
        },
        {
          type: 'list',
          items: [
            '**Does the product work?** The reviewer uses the product, reads the code, and checks if the main features work as described. They look for parts that break under real use or take too long to change.',
            '**The code and the setup.** They check how the code is organised, how it is tested, and how new versions are released. The question is simple: can another team take this over and keep it running?',
            '**Who owns it.** They check if the code lives in the company repository, if the accounts are in the company name, and if any supplier holds the keys. Code owned by an agency, or locked to one vendor, is a serious risk.',
            '**Security and private data.** They check logins, access rights, backups, and how private data is stored. Health, financial, and personal data get extra attention. For example, a health product in the US must follow HIPAA, the law that protects patient health information.',
            '**Running costs and tools.** They look at cloud bills, AI tool costs, software licences, and long contracts. Rising costs, or a tool you cannot leave, can lower the value of the business.',
            '**The team and the plan.** They check who knows how the product works, what documentation exists, and what the plan is for the next year. If one person holds all the knowledge, the investor sees risk.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Some reviewers also check that your numbers match the product. If your pitch says 10,000 users, they may look for proof in the system.',
        },
      ],
    },
    {
      id: 'what-red-flags-look-like',
      heading: 'What red flags look like',
      body: [
        {
          type: 'paragraph',
          text: 'A red flag is any finding that makes an investor stop and worry. These are the most common ones we see:',
        },
        {
          type: 'list',
          items: [
            'The code lives in an agency account, not in your repository.',
            'Nobody on your team can explain how the product is hosted or what it costs to run.',
            'One developer knows everything, and there is no documentation.',
            'The product breaks when traffic grows, or simple changes take weeks.',
            'Private data is stored without proper access controls or backups.',
            'AI, cloud, or software bills are high and growing, with no clear cap.',
            'Two versions of the product exist, and nobody is sure which one is live.',
          ],
        },
        {
          type: 'paragraph',
          text: 'None of these means the business is bad. They mean the tech needs work before someone puts money in.',
        },
        {
          type: 'callout',
          title: 'A real example',
          text: 'In one startup program, we audited 13 startups. We found agency dependency, vendor lock-in, unsustainable AI costs, and compliance gaps. Fixing the tech before the deals closed saved over $225,000 in potential losses, and we rebuilt 7 of the startups from the ground up.',
        },
        {
          type: 'paragraph',
          text: 'You can read the full story in [the TGO case study](/case-studies/tgo).',
        },
      ],
    },
    {
      id: 'why-it-matters',
      heading: 'Why it matters to you, not only the investor',
      body: [
        {
          type: 'paragraph',
          text: 'Founders sometimes treat the review as a problem for the investor only. It is not. The findings are about your business, and you will live with them after the money arrives.',
        },
        {
          type: 'paragraph',
          text: 'A strong review gives you three things:',
        },
        {
          type: 'list',
          items: [
            '**Leverage.** When the tech is clean, the conversation stays on price and terms, not on risk.',
            '**A clear plan.** You learn what to fix first, what can wait, and what it will cost.',
            '**Speed.** Fixing problems before the review keeps the deal moving. StockUp passed Series A technical due diligence with zero broken releases during its rebuild, and the review found no blocking issues.',
          ],
        },
        {
          type: 'paragraph',
          text: 'A review also helps without a funding round. Many founders ask for one simply to learn what is weak before it costs them users or money. You can see how we helped StockUp in [the StockUp case study](/case-studies/stockup).',
        },
      ],
    },
    {
      id: 'how-to-get-ready',
      heading: 'How to get ready before the review',
      body: [
        {
          type: 'paragraph',
          text: 'You do not need to rewrite your product to prepare. Start with the basics:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Check ownership.** Make sure the code is in your repository and the main accounts are in your company name.',
            '**Write a one-page map.** List the main parts of the product, where they are hosted, and who has access.',
            '**List your running costs.** Add up cloud, AI, and software bills. Find unused tools and cancel them.',
            '**Fix the security basics.** Remove old accounts, turn on backups, and write down how you would recover from a failure.',
            '**Gather your product numbers.** Users, usage, uptime, and revenue should match what you show investors.',
            '**Get an outside review early.** Ask a senior person who does not work on the product to look at the tech before the investor does.',
          ],
        },
        {
          type: 'callout',
          title: 'What a review from Acaree gives you',
          text: 'We check the code, the setup, and security. You get a plain-language report, a list of risks ordered by urgency, and a clear price to fix each issue. Then we go through it with you on a 60-minute call.',
        },
        {
          type: 'paragraph',
          text: 'Technical audits start at **$1,000**. The final price depends on the size of the product and how many startups we review, and it is fixed before we start. You can see what is included on our [pricing page](/pricing).',
        },
      ],
    },
    {
      id: 'next-step',
      heading: 'Next step',
      body: [
        {
          type: 'paragraph',
          text: 'If an investor review is coming up, or you simply want to know what a review would find, tell us about your product. We reply within 24 hours and give you one fixed quote for a technical audit.',
        },
      ],
    },
  ],
  cta: {
    title: 'Find the problems before the investor does.',
    body: 'Tell us what you are building. We reply within 24 hours and give you one fixed quote for a technical audit.',
  },
}

export default post
