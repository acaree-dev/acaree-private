import type { Post } from '@/lib/blog'

const post: Post = {
  slug: 'how-long-does-it-take-to-build-an-mvp',
  title: 'How long does it take to build an MVP?',
  description:
    'What an MVP timeline depends on, what slows a build down, and how to scope your first version for a faster launch.',
  category: 'From idea to launch',
  publishedAt: '2026-12-23',
  intro: [
    {
      type: 'paragraph',
      text: 'You have an idea. You want to know one thing before you spend money: when will real users be able to use it?',
    },
    {
      type: 'paragraph',
      text: 'An MVP (a minimum viable product) is the first working version of your product. It is the smallest version that real users can use and pay for. It is not a demo. It is not a set of slides. It is a product.',
    },
    {
      type: 'paragraph',
      text: 'This guide gives you a clear answer on timing. It shows what makes a build shorter or longer, what slows a build down, and how to scope your first version so you can launch sooner.',
    },
  ],
  sections: [
    {
      id: 'short-answer',
      heading: 'The short answer',
      body: [
        {
          type: 'paragraph',
          text: 'Most MVPs take **6 to 12 weeks**. The exact time depends on one thing: scope. Scope means what the product must do, who uses it, and what it must connect to.',
        },
        {
          type: 'paragraph',
          text: 'At Acaree, MVP builds start at **$3,000**. You get one fixed quote before we start, and the code lives in your repository from day one.',
        },
        {
          type: 'paragraph',
          text: 'Some products move faster. A product that handles private patient data will take longer than a simple booking tool. That is normal, and a good team will tell you why.',
        },
        {
          type: 'callout',
          title: 'Can I launch an MVP in 6 weeks?',
          text: 'Yes, if the scope is small and everyone makes decisions fast. Six weeks is a real target for a focused first version. It is not a promise for every product.',
        },
      ],
    },
    {
      id: 'what-changes-the-timeline',
      heading: 'What makes a build shorter or longer',
      body: [
        {
          type: 'paragraph',
          text: 'Five things have the biggest effect on your timeline:',
        },
        {
          type: 'list',
          items: [
            '**User roles.** One type of user is faster to build than three. A product for patients, doctors, and clinic admins needs more screens, rules, and checks.',
            '**Payments and logins.** Taking money or handling accounts adds work that must be secure and reliable.',
            '**Integrations.** Connecting to a calendar, a payment provider, a government system, or an AI tool takes time and testing. Each outside system can be slow to set up.',
            '**Rules and data.** Health, finance, and legal data need extra care. PracticeFlow had to handle private patient data from day one. HIPAA is a US law that protects patient health information. That work was built in from the start.',
            '**How much you build now.** A focused first version ships faster than one that tries to include every feature.',
          ],
        },
        {
          type: 'paragraph',
          text: 'None of these are secrets. A good team explains them to you in plain words and shows you what each choice does to the timeline and the price. You can read more about how scope and cost connect in [our guide to MVP cost](/blog/how-much-does-an-mvp-cost).',
        },
      ],
    },
    {
      id: 'a-six-week-build',
      heading: 'What a 6-week build looks like',
      body: [
        {
          type: 'paragraph',
          text: 'A fast build is not a rushed build. It is a small, clear build with a team that makes decisions on time.',
        },
        {
          type: 'list',
          items: [
            '**One clear goal.** The first version does one job well for one main type of user.',
            '**A short must-have list.** You agree what is in the first version, and what waits for later.',
            '**Progress you can see.** Working demos as the build moves on, and one shared tracker you can open at any time. Problems show up early, while they are cheap to fix.',
            '**Fast answers.** When the team asks a question, you answer it in a day or two, not a week.',
            '**Code in your repository from day one.** Nothing is locked away. You can see the work as it grows.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Week one is about the base: the setup, the first screens, and the path a user takes. The middle weeks add the core features, one working piece at a time. The last weeks test the product with real use, fix what feels rough, and prepare the launch.',
        },
        {
          type: 'paragraph',
          text: 'With these in place, a small product can go from kickoff to launch in about six weeks. We build MVPs as one of our core [services](/services), and you can see where every service starts on our [pricing page](/pricing).',
        },
      ],
    },
    {
      id: 'what-slows-a-build-down',
      heading: 'What slows a build down',
      body: [
        {
          type: 'paragraph',
          text: 'Most delays do not come from code. They come from four things:',
        },
        {
          type: 'list',
          items: [
            '**Changing scope.** Every new feature you add mid-build moves the finish line. Small changes are fine. Changing the plan every week is not.',
            '**Slow decisions.** If the team waits days for an answer on a key choice, the build waits too.',
            '**Waiting on accounts and data.** Domain names, payment accounts, cloud accounts, and test data must be ready. When they arrive late, the work that depends on them stalls.',
            '**Rebuilding a weak base.** A quick, cheap build with a weak base often breaks under real users. Then you pay for the same product twice: once to build it, and again to rebuild it.',
          ],
        },
        {
          type: 'callout',
          title: 'Why MVPs take longer than planned',
          text: 'Often the plan was too big for the time, or the team did not show real progress each week. Ask for a working demo at each stage. It is the simplest way to see the truth early.',
        },
        {
          type: 'paragraph',
          text: 'The good news: you can prevent most delays before they start. Agree the must-have list in writing. Pick one person who can make final decisions, so the team never waits. Open the accounts the build depends on in week one. And keep your later list for version two, so a good idea does not turn into a sudden change of plan.',
        },
      ],
    },
    {
      id: 'two-real-timelines',
      heading: 'Two real timelines',
      body: [
        {
          type: 'paragraph',
          text: 'Timelines look different for different products. Here are two builds we did.',
        },
        {
          type: 'paragraph',
          text: '**Carepro** is a telehealth platform that connects doctors and patients. The founder was a clinician with no engineering team. We cut the scope to the core of a safe consultation and launched V1 in **60 days**. It included doctor and patient onboarding, booking, secure video consultations, and patient records. Since then, it has served **32,000+ patients** with zero downtime during upgrades. You can read the full story in [the Carepro case study](/case-studies/carepro).',
        },
        {
          type: 'paragraph',
          text: '**PracticeFlow** is a health platform for clinics. It had to handle private patient data from day one, with audit trails and secure access controls. We designed for compliance first and launched in **16 weeks**, with **800+ users** at launch and no compliance rework. You can read the full story in [the PracticeFlow case study](/case-studies/practiceflow).',
        },
        {
          type: 'paragraph',
          text: 'Same team, same way of working. One build took 60 days. The other took 16 weeks. The difference was the scope and the rules around the data.',
        },
      ],
    },
    {
      id: 'how-to-scope-your-mvp',
      heading: 'How to scope your MVP',
      body: [
        {
          type: 'paragraph',
          text: 'Scoping is the most useful hour you will spend. Make two lists:',
        },
        {
          type: 'list',
          ordered: true,
          start: 1,
          items: [
            '**Must-have:** the smallest set of features that lets one real user do one real job. If a feature does not serve that job, it is not a must-have.',
            '**Later:** everything else. New features, extra user types, reports, settings, and nice-to-haves. Write them down so you do not lose them, then set them aside.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Then ask three questions about each must-have:',
        },
        {
          type: 'list',
          items: [
            '**What happens if we skip it?** If the user can still do the main job, skip it for now.',
            '**Can we do a simple version first?** A basic version now beats a perfect version later.',
            '**Does it need an outside system?** Each integration adds time. Add only what the first version truly needs.',
          ],
        },
        {
          type: 'callout',
          title: 'What should I build first in an MVP?',
          text: 'Build the one path a real user takes from start to finish. Everything that is not on that path can wait for version two.',
        },
        {
          type: 'paragraph',
          text: 'Here is a simple test for your list. Describe your product in one sentence: what it does, who it is for, and what it replaces. Every must-have item should help that sentence. If you cannot explain why an item is on the list, move it to later.',
        },
        {
          type: 'paragraph',
          text: 'A clear scope gives you a clear timeline and a fixed price. That is why we agree the scope first, then give one fixed quote before we start.',
        },
      ],
    },
    {
      id: 'next-step',
      heading: 'Next step',
      body: [
        {
          type: 'paragraph',
          text: 'Tell us what you are building, who it is for, and your target launch date. We reply within 24 hours. After a 30-minute call, you get one fixed quote within 3 days, with a timeline week by week.',
        },
      ],
    },
  ],
  cta: {
    title: 'Get one fixed quote before you commit.',
    body: 'Tell us about your product. We reply within 24 hours and give you a clear, fixed price and timeline after a short call.',
  },
}

export default post
