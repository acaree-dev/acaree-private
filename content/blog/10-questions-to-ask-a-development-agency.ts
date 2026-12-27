import type { Post } from '@/lib/blog'

const post: Post = {
  slug: '10-questions-to-ask-a-development-agency',
  title: '10 questions to ask a development agency',
  description:
    'The 10 questions to ask a software development agency before you sign, about price, ownership, how they work, and proof.',
  category: 'Choosing a tech partner',
  publishedAt: '2026-12-21',
  intro: [
    {
      type: 'paragraph',
      text: 'You have the idea, the budget, and a short list of teams. Now comes the hard part: you do not write code, so how do you tell which team is good?',
    },
    {
      type: 'paragraph',
      text: 'If you are hiring a development agency for a startup without a technical team, the answer is not a test of technical skill. It is a set of plain questions about money, ownership, and how the team works. A good team will welcome them. A weak team will give vague answers.',
    },
    {
      type: 'paragraph',
      text: 'Here are the 10 questions to ask a software development agency before you sign. Ask every team the same questions, and compare the answers side by side.',
    },
  ],
  sections: [
    {
      id: 'short-answer',
      heading: 'The short answer',
      body: [
        {
          type: 'paragraph',
          text: 'You do not need to know technical terms to choose a partner. You need clear answers to four things: who owns the work, how the price is set, what you see each week, and how you can leave.',
        },
        {
          type: 'paragraph',
          text: 'The best team answers in plain words, in writing, and without pressure. If an answer is vague, treat it as a warning.',
        },
        {
          type: 'callout',
          title: 'A simple rule',
          text: 'You are choosing a partner for 6 to 12 weeks or more, not buying a single task. Choose the team that gives you clear answers and puts them in writing.',
        },
      ],
    },
    {
      id: 'questions-about-price',
      heading: 'Questions about price',
      body: [
        {
          type: 'paragraph',
          text: 'Price is where most worries start. These two questions keep the number honest.',
        },
        {
          type: 'list',
          ordered: true,
          start: 1,
          items: [
            '**Is the price fixed, and what would change it?** A good team gives one fixed number before work starts. The price should only change when you ask for new work outside the agreed scope, and only after you agree a new price. At Acaree, the quote is fixed before we start. If we missed something in our estimate, that is on us. Small changes are free. You can see what a fixed quote should include in [our guide to MVP cost](/blog/how-much-does-an-mvp-cost).',
            '**What exactly is included, and what is not?** Ask for a plain list of features, a week-by-week timeline, and what happens after launch. A low number means little if half of the product is not in it.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Also ask how you can pay. Some teams offer fixed price, a monthly retainer, or part cash and part shares. At Acaree, builds start at $3,000, and you can split the price into monthly payments over up to 12 months (terms and conditions apply). You can see where our core services start on our [pricing page](/pricing).',
        },
      ],
    },
    {
      id: 'questions-about-ownership',
      heading: 'Questions about ownership',
      body: [
        {
          type: 'paragraph',
          text: 'This is the part founders forget to ask about, and the part that is hardest to fix later. Make sure the answers are written in the contract.',
        },
        {
          type: 'list',
          ordered: true,
          start: 3,
          items: [
            '**Whose repository will the code live in?** A repository is the place where the code is stored and tracked. The answer should be: yours, from day one. If the code starts in the team account, ask how and when it moves to you. The code should live in your repository from the first day of work.',
            '**Whose name is on the accounts?** Code hosting, cloud servers, the app stores, your domain name, and payment accounts should be in your company name. If the team holds the keys, ask why and what happens when you part ways.',
            '**What happens if I want to stop?** You should leave with the code, the accounts, and the documentation. Ask about exit fees. At Acaree there is no exit fee and no lock-in: if you stop, you take everything with you. The intellectual property is yours, and we put that in writing.',
          ],
        },
      ],
    },
    {
      id: 'questions-about-how-they-work',
      heading: 'Questions about how they work',
      body: [
        {
          type: 'paragraph',
          text: 'You will work with this team every week, so ask how the week looks.',
        },
        {
          type: 'list',
          ordered: true,
          start: 6,
          items: [
            '**Will I see a working demo, or only reports?** You want to see the product, not a slide deck about it. Working demos show real progress and let you catch problems early. Ask how often you will see the product. At Acaree, you get working demos as the build moves on, plus one shared tracker you can open at any time.',
            '**Who do I talk to, and how fast do you reply?** One senior person who works on your product beats a chain of account managers. Ask how fast the team answers a request. At Acaree, every request is written down and answered within 24 hours, and you talk to the senior engineer doing the work. You can read more about [our team](/company).',
          ],
        },
      ],
    },
    {
      id: 'questions-about-proof',
      heading: 'Questions about proof',
      body: [
        {
          type: 'paragraph',
          text: 'Any team can say it builds great products. Ask for evidence.',
        },
        {
          type: 'list',
          ordered: true,
          start: 8,
          items: [
            '**Can I see a product you built and talk to that founder?** Ask for one real example, ideally in your industry or a similar one. Some client names are under NDA (a written promise not to share the name), so the team may not name every client. They can still show you the work or set up a reference call.',
            '**What went wrong on a past project, and what did you do?** Every real team has a story. A team that says nothing ever goes wrong is not telling the truth. The answer shows how they handle problems when they happen.',
          ],
        },
      ],
    },
    {
      id: 'questions-about-after-launch',
      heading: 'Questions about after launch',
      body: [
        {
          type: 'paragraph',
          text: 'Launch is not the end. Ask what happens the day after.',
        },
        {
          type: 'list',
          ordered: true,
          start: 10,
          items: [
            '**What happens after launch?** Will the team stay for fixes and new features, or hand over cleanly to your own developers? Ask how they help you hire your first engineers when the time is right. At Acaree, we stay as long as you need us. We can also help you find, interview, and onboard your own team, then hand the work over cleanly. You can see this service on our [services page](/services).',
          ],
        },
      ],
    },
    {
      id: 'red-flags-to-watch-for',
      heading: 'Red flags to watch for',
      body: [
        {
          type: 'paragraph',
          text: 'Some answers should make you stop and think:',
        },
        {
          type: 'list',
          items: [
            'The team cannot give one fixed price, or says the price will be clear later.',
            'The code will live in their account, not in yours.',
            'Nobody can tell you who you will talk to each week.',
            'There is no working demo in the plan, only status reports.',
            'The team has no example you can see, or no past client you can speak to.',
            'They promise every feature for a very low price, without asking questions about your scope.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Weak tech is often hidden in plain sight. In one startup program, we audited 13 startups and found agency dependency, vendor lock-in, rising AI costs, and gaps in compliance. Fixing these points before the deals closed saved over $225,000 in potential losses. You can read the full story in [the TGO case study](/case-studies/tgo).',
        },
        {
          type: 'callout',
          title: 'A low price with no clear answers is not a bargain',
          text: 'It usually means you will pay again later. A clear quote and clear ownership from day one cost less than fixing a bad build.',
        },
      ],
    },
    {
      id: 'next-step',
      heading: 'Next step',
      body: [
        {
          type: 'paragraph',
          text: 'Use these questions with every team on your list, including us. Then compare the answers. The team that answers clearly is the team that will build clearly.',
        },
        {
          type: 'paragraph',
          text: 'If you want to see how we answer them, tell us about your product. We reply within 24 hours, and after a 30-minute call you get one fixed quote within 3 days.',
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
