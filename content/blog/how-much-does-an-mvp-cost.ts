import type { Post } from '@/lib/blog'

const post: Post = {
  slug: 'how-much-does-an-mvp-cost',
  title: 'How much does an MVP cost?',
  description:
    'What drives the price of a startup MVP, why a cheap build often costs more later, and what a fixed quote should include.',
  category: 'Cost and quotes',
  publishedAt: '2026-12-19',
  intro: [
    {
      type: 'paragraph',
      text: 'If you are a non-technical founder, the first quote for your product can feel like a guess. One team says one number. Another team says something very different. You have no easy way to tell which one is fair.',
    },
    {
      type: 'paragraph',
      text: 'An MVP (a minimum viable product) is the first working version of your product. It is the smallest version that real users can use and pay for. It is also the base you will build on for years.',
    },
    {
      type: 'paragraph',
      text: 'This guide gives you a clear way to think about MVP cost. It shows what changes the price, why a cheap build often costs more later, and what a fixed quote should include.',
    },
  ],
  sections: [
    {
      id: 'short-answer',
      heading: 'The short answer',
      body: [
        {
          type: 'paragraph',
          text: 'There is no single price for an MVP. The price depends on your scope: what the product must do, who uses it, and what it must connect to.',
        },
        {
          type: 'paragraph',
          text: 'At Acaree, scalable MVP builds start at **$3,000**. You get one fixed quote before we start. If we missed something in our estimate, that is on us. You can also split the price into monthly payments over up to **12 months** (terms and conditions apply).',
        },
        {
          type: 'paragraph',
          text: 'Most builds take **6 to 12 weeks**. You see working demos as the build moves on, and the code lives in your repository from day one.',
        },
        {
          type: 'callout',
          title: 'Why “from $3,000” and not one single number?',
          text: 'A simple booking tool and a health platform with private patient data are very different builds. We give you one fixed number after a 30-minute call, once we understand your scope.',
        },
      ],
    },
    {
      id: 'what-changes-the-price',
      heading: 'What changes the price',
      body: [
        {
          type: 'paragraph',
          text: 'Most of the price comes from five things:',
        },
        {
          type: 'list',
          items: [
            '**User roles.** A product with one type of user is simpler than one with patients, doctors, and admins. Each role adds screens, rules, and checks.',
            '**Payments and accounts.** Taking money or handling logins adds work that must be secure and reliable.',
            '**Integrations.** Connecting to a calendar, a payment provider, a government system, or an AI tool takes time and testing.',
            '**Rules and data.** Health, finance, and legal data need extra checks. For example, PracticeFlow needed a HIPAA-ready base from day one. HIPAA is a US law that protects patient health information.',
            '**How much you build now.** A focused first version costs less than building every feature at once. We help you choose what to build first, and what to skip.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Good teams do not hide these choices. They explain them in plain words and show you what each one does to the price.',
        },
      ],
    },
    {
      id: 'why-cheap-mvps-cost-more',
      heading: 'Why a cheap MVP costs more later',
      body: [
        {
          type: 'paragraph',
          text: 'It is easy to find someone who will build a quick version for very little money. It is harder to find someone who builds it so it still works when users arrive.',
        },
        {
          type: 'paragraph',
          text: 'A product with a weak base breaks under real users. It is slow to change. It cannot pass an investor tech check. So you pay for it again when you rebuild.',
        },
        {
          type: 'paragraph',
          text: 'We see this often. In one startup program, we audited **13 startups** and found over **$225,000** in potential losses before the deals closed. The problems included agency dependency, vendor lock-in, rising AI costs, and gaps in compliance. You can read the full story in [the TGO case study](/case-studies/tgo).',
        },
        {
          type: 'paragraph',
          text: 'The opposite also happens. When the base is right, growth is calm. Carepro launched its first version in **60 days** and now serves **32,000+ patients** with zero downtime during upgrades. PracticeFlow launched a HIPAA-ready platform in **16 weeks** with no compliance rework.',
        },
        {
          type: 'callout',
          title: 'What “scalable” means in plain words',
          text: 'A scalable product can take more users and more data without breaking. You do not need the biggest system on day one. You need a base that does not need a rewrite before your next round.',
        },
      ],
    },
    {
      id: 'what-a-fixed-quote-includes',
      heading: 'What a fixed quote should include',
      body: [
        {
          type: 'paragraph',
          text: 'A fixed quote is only useful if it is clear. Before you sign, make sure it lists:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'The features included in the first version, in plain words.',
            'The timeline, week by week.',
            'What happens when you ask for a small change. At Acaree, small changes are free.',
            'Who owns the code and the accounts. The answer should be: you.',
            'What happens after launch, and how you can leave.',
          ],
        },
        {
          type: 'callout',
          title: 'A rule that protects you',
          text: 'The price should only change when you ask for new work outside the agreed scope. And then you agree a new fixed price first.',
        },
      ],
    },
    {
      id: 'how-you-can-pay',
      heading: 'How you can pay',
      body: [
        {
          type: 'paragraph',
          text: 'Not every founder wants the same deal. We offer three simple ways to pay:',
        },
        {
          type: 'list',
          items: [
            '**Fixed price.** One number, agreed before we start. You pay at clear milestones. If we missed something in our estimate, that is on us.',
            '**Monthly retainer.** A set number of days each month for ongoing work, like a fractional CTO or a steady stream of new features.',
            '**Equity or hybrid.** We can take part of the payment in shares, or mix cash and shares. This only happens if both sides agree.',
          ],
        },
        {
          type: 'paragraph',
          text: 'You can also split a fixed price into monthly payments over up to **12 months** (terms and conditions apply). You start building now and pay as you go. You can see where our core services start on our [pricing page](/pricing).',
        },
      ],
    },
    {
      id: 'questions-to-ask',
      heading: 'Questions to ask before you sign',
      body: [
        {
          type: 'paragraph',
          text: 'Use these questions with any team, including us:',
        },
        {
          type: 'list',
          items: [
            '**Is the price fixed, or can it grow?** A fixed quote should not change unless you ask for new work.',
            '**Will I see a working demo, or a slide deck?** You should see the product as it grows, not slides about it.',
            '**Does the code live in my repository from day one?** If the answer is no, ask why.',
            '**Who do I talk to when I have a question?** You want the person doing the work, not a chain of managers.',
            '**What happens if I want to stop?** You should leave with the code, the accounts, and the documentation. No exit fee.',
          ],
        },
        {
          type: 'paragraph',
          text: 'If the answers are vague, the price will be vague too.',
        },
      ],
    },
    {
      id: 'next-step',
      heading: 'Next step',
      body: [
        {
          type: 'paragraph',
          text: 'Tell us what you are building, your timeline, and your budget. We reply within 24 hours. After a 30-minute call, you get one fixed quote within 3 days.',
        },
      ],
    },
  ],
  cta: {
    title: 'Get one fixed quote before you commit.',
    body: 'Tell us about your product. We reply within 24 hours and give you a clear, fixed price after a short call.',
  },
}

export default post
