import {
  Capability,
  ProcessStep,
  CaseStudy,
  Reason,
  FAQItem,
  ServicePillar,
  ValueItem,
} from '../types';

export const BRAND = {
  name: 'Ctop Digital',
  fullName: 'Ctop Digital Solution',
  tagline: 'Sales. Funnels. Growth systems.',
  positioning:
    'We help African entrepreneurs, SMEs and builders turn attention into customers with offers, funnels and AI powered systems built for how the market actually buys.',
  mantra: "We don't sell websites. We build the road from attention to revenue.",
  email: 'hello@ctopdigital.com',
  location: 'Nigeria · Serving clients globally',
};

export const HERO = {
  eyebrow: 'Ctop Digital. Sales. Funnels. Growth systems.',
  headline: 'Attention is not income.',
  headlineAccent: 'We build the system that turns one into the other.',
  description:
    'For African entrepreneurs, SMEs and builders who have an audience, a product or enquiries, but no clear road from interest to payment. Funnel strategy decides the buyer path. Design builds trust. We ship the system fast.',
  primaryCta: 'Start with a diagnosis',
  secondaryCta: 'See selected work',
  trustLine: 'One buyer path. One clear offer. One road to payment.',
};



export const PROBLEM = {
  eyebrow: 'Where revenue leaks',
  headline: 'Most businesses do not have a traffic problem.',
  subhead: 'They have a leakage problem.',
  intro:
    'Attention arrives, then the buyer has to guess. The offer is unclear, the next step is buried, payment takes too many messages, and follow up depends on memory.',
  resultLabel: 'The leaks we look for first:',
  points: [
    'An audience with no clear offer to buy.',
    'An offer with no direct road to payment.',
    'Enquiries that expire inside chat threads.',
    'Tools bought before the process exists.',
  ],
  bridgeLead: 'The problem is rarely effort.',
  bridgeHighlight: 'It is a disconnected buyer path.',
};

export const SOLUTION = {
  eyebrow: 'The mechanism',
  headline: 'One connected path from attention to revenue.',
  headlineLines: ['One connected path', 'from attention to revenue.'],
  manifesto: [
    'We connect the offer, page, payment path, follow up and measurement into one system. Every step answers the buyer\'s next question and moves them one decision closer.',
  ],
  mantraLead: 'Funnel strategy decides the buyer path.',
  mantraAccent: 'Design builds trust. Systems ship it fast.',
};

export const CAPABILITIES_SECTION = {
  eyebrow: 'What we build',
  headline: 'Three builds. One revenue system.',
  description:
    'No menu of disconnected services. We build the parts your buyer path is missing, in the order that removes the biggest leak first.',
};

export const CAPABILITIES: Capability[] = [
  {
    id: 'funnel-strategy',
    title: 'Funnel strategy',
    description:
      'We clarify the offer, the buyer, the promise and the sequence of decisions that leads to payment. Outcome: a buyer who knows what to do next.',
    iconName: 'Filter',
  },
  {
    id: 'design-trust',
    title: 'Design that builds trust',
    description:
      'Pages and brand presentation that make the offer easy to understand, believe and act on, especially on a phone. Outcome: fewer doubts before the click.',
    iconName: 'Palette',
  },
  {
    id: 'systems-fast',
    title: 'Systems shipped fast',
    description:
      'Websites, order pages, automation and AI assisted workflows built and connected without bloated timelines. Outcome: a live path you can sell through and improve.',
    iconName: 'Bot',
  },
];

export const PROCESS_SECTION = {
  eyebrow: 'Our Process',
  headline: 'Strategy Before Execution.',
  description:
    'Every successful engagement begins with diagnosis: understanding your business and your current digital reality before we plan or build.',
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'diagnose',
    title: 'Diagnose',
    description:
      'We map your offer, traffic, enquiries, payment path and follow up to find where buyers drop off.',
  },
  {
    id: 'strategize',
    title: 'Strategize',
    description: 'We turn findings into a prioritized roadmap tied to measurable outcomes.',
  },
  {
    id: 'design-build',
    title: 'Design & Build',
    description: 'We bring the plan to life with thoughtful design and robust technology.',
  },
  {
    id: 'launch',
    title: 'Launch',
    description: 'We deploy with precision and confidence.',
  },
  {
    id: 'optimize',
    title: 'Optimize',
    description: 'We measure, re-scan, and refine so results compound over time.',
  },
];

export const DIAGNOSIS = {
  eyebrow: 'Start here',
  headline: 'Before we build, we diagnose.',
  body: 'Send us what you sell, where buyers come from and where enquiries currently land. We will identify the first leak to fix before recommending a build.',
  points: [
    'What you sell and who it is for',
    'Where attention and enquiries come from',
    'How payment and follow up happen today',
    'The first fix, in plain language',
  ],
  note: 'No invented results. No pressure to buy a bigger system than the problem requires.',
  cta: 'Request a diagnosis',
  processTitle: 'Diagnosis before design',
  processBody:
    'Every engagement starts by tracing the buyer path from first click to payment and follow up, so the build fixes a named leak instead of adding decoration.',
};

export const CASE_STUDIES_SECTION = {
  eyebrow: 'Selected Engagements',
  headlineLines: ['Selected work.', 'Systems, not decoration.'],
  description:
    'A selection of client platforms and internal ventures. Each story shows the problem, what was built and the role it plays. Results are only stated where they can be verified.',
  cta: 'View selected work',
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'bridge-africa-academia',
    client: 'The Bridge Africa Academia',
    subtitle: 'Building a Global Online School Rooted in African Identity',
    category: 'Digital Products',
    kind: 'client',
    featured: false,
    labels: ['Website Platform', 'Brand Positioning', 'Growth Strategy', 'Conversion Optimization'],
    challenge:
      'An online British curriculum school serving African families in the UAE and diaspora needed a digital presence that communicated heritage, trust, and enrollment clarity across continents.',
    approach:
      'We designed and built a conversion-focused education platform around identity, curriculum clarity, and enrollment journeys, so parents could understand the offering and take the next step with confidence.',
    delivered: [
      'Website Strategy',
      'UI/UX Design',
      'Web Development',
      'Enrollment Funnel',
      'Content Structure',
      'Performance Optimization',
    ],
    impact:
      'A digital school platform designed to make curriculum, heritage and the enrollment next step clear to families.',
    url: 'https://thebridgeafricaacademia.com/',
    accentColor: 'brand-green',
  },
  {
    id: 'voltsolar',
    client: 'VoltSolar',
    subtitle: 'Simplifying Solar System Design Through Intelligent Software',
    category: 'Digital Products',
    kind: 'client',
    featured: true,
    labels: ['Product Design', 'Digital Transformation', 'AI Integration', 'Analytics'],
    challenge:
      'Solar professionals often rely on spreadsheets and manual calculations, slowing down project delivery and increasing the risk of costly sizing errors.',
    approach:
      'We designed an intelligent web application that streamlines solar system design, from load calculation and battery sizing to inverter selection and proposal generation.',
    delivered: [
      'Product Strategy',
      'UX Research',
      'UI Design',
      'SaaS Platform',
      'Calculation Engine',
      'Dashboard Design',
    ],
    impact:
      'A structured workflow for load, battery and inverter decisions, built to reduce manual calculation steps.',
    url: 'https://voltsolar.learnwithchris.app',
    accentColor: 'brand-yellow',
  },
  {
    id: 'krossbell-global',
    client: 'Krossbell Global',
    subtitle: 'Designing a Website Built for Business Growth',
    category: 'Brand & Corporate Platforms',
    kind: 'client',
    featured: true,
    labels: ['Growth Strategy', 'Conversion Optimization', 'Website Platform', 'Marketing Systems'],
    challenge:
      'An outdated online presence no longer reflected the quality of the business or supported lead generation.',
    approach:
      'Rather than redesigning pages, we redesigned the customer journey. Every page was built around clarity, trust, and conversion.',
    delivered: [
      'Website Strategy',
      'UI/UX',
      'Web Development',
      'Copywriting',
      'Performance Optimization',
    ],
    impact:
      'A clearer digital platform designed to explain the offer and give prospects a direct enquiry path.',
    accentColor: 'brand-orange',
  },
  {
    id: 'devsoses',
    client: 'DevSoses',
    subtitle: 'Repositioning an Engineering Company for the Digital Era',
    category: 'Brand & Corporate Platforms',
    kind: 'client',
    featured: true,
    labels: ['Brand Positioning', 'Website Platform', 'Conversion Optimization', 'Growth Strategy'],
    challenge:
      'The engineering firm needed a stronger online presence that reflected its expertise and credibility while generating new business opportunities.',
    approach:
      "We built DevSoses' digital presence around clarity, trust, and conversion, including their website and Google Business Profile, designed to communicate technical capability and open new opportunities.",
    delivered: [
      'Brand Messaging',
      'Website Design',
      'Copywriting',
      'SEO Foundation',
      'Google Business Profile',
      'Lead Generation',
    ],
    impact:
      'A professional digital presence that explains technical capability in language buyers can act on.',
    url: 'https://www.devsosesinternational.com/',
    accentColor: 'brand-green',
  },
  {
    id: 'learnwithchris',
    client: 'LearnWithChris',
    subtitle: 'Our Internal Digital Learning Venture',
    category: 'Digital Products',
    kind: 'internal',
    featured: true,
    labels: ['Growth Strategy', 'Website Platform', 'Sales Funnel', 'Business Automation'],
    challenge:
      'We needed more than a brochure site for our own education brand. LearnWithChris required a platform that could deliver courses, build trust, capture leads, and support long-term product growth.',
    approach:
      'We built LearnWithChris as an internal Ctop venture: brand positioning, user experience, course delivery, lead generation, and a scalable architecture we could iterate on ourselves.',
    delivered: [
      'Brand Strategy',
      'UI/UX Design',
      'Website Development',
      'Learning Platform',
      'Sales Funnel',
      'Email Automation',
    ],
    impact:
      'An internal learning platform used to teach, publish offers and test the same buyer path principles we build for clients.',
    url: 'https://learnwithchris.app',
    accentColor: 'brand-purple',
  },
  {
    id: 'testify-ai',
    client: 'TestifyAI',
    subtitle: 'AI-Powered Testimonial Collection for Client Proof',
    category: 'AI & Business Tools',
    kind: 'internal',
    featured: false,
    labels: ['AI Integration', 'Marketing Systems', 'Product Design', 'Conversion Optimization'],
    challenge:
      'Collecting usable testimonials is slow, awkward, and inconsistent, which leaves marketing and case pages short on real social proof.',
    approach:
      'We built TestifyAI as an internal Ctop tool so clients can submit feedback and AI helps shape polished testimonials ready for websites, ads, and engagement stories.',
    delivered: [
      'Product Strategy',
      'AI Workflow',
      'Collection Experience',
      'Testimonial Formatting',
      'Internal Ops Tooling',
    ],
    impact:
      'An internal tool for collecting and formatting client feedback for use where permission has been given.',
    accentColor: 'brand-yellow',
  },
  {
    id: 'signal',
    client: 'Signal',
    subtitle: "Ctop's Internal Growth Analytics Platform",
    category: 'Growth Systems',
    kind: 'internal',
    featured: false,
    labels: ['Analytics', 'Marketing Systems', 'Growth Strategy', 'Business Automation'],
    challenge:
      'Campaign links, attribution, and reporting were scattered across tools, making it harder to see what actually drives growth for the agency and our clients.',
    approach:
      'We built Signal as an internal platform for analytics, link building and tracking, and link shortening, so Ctop can measure campaigns and share cleaner attribution in one place.',
    delivered: [
      'Analytics Dashboard',
      'Link Tracking',
      'Link Shortener',
      'Attribution Views',
      'Internal Reporting',
    ],
    impact:
      'An internal workspace for tracking links and campaign attribution in one place.',
    accentColor: 'brand-orange',
  },
];

export const WHY_SECTION = {
  eyebrow: 'Why Ctop',
  headline: 'Why Ctop, in plain terms',
  description: 'A small, direct build partner for businesses that need a clearer road to revenue.',
};

export const WHY_CTOP: Reason[] = [
  {
    id: 'buyer-path',
    title: 'Buyer path first',
    description: 'We start with how a stranger becomes a customer, not with colours, pages or tools.',
  },
  {
    id: 'market-fit',
    title: 'Built for this market',
    description: 'Mobile first, payment aware and honest about trust, data cost and how buyers actually decide.',
  },
  {
    id: 'one-system',
    title: 'One connected system',
    description: 'Offer, design, build, follow up and measurement are planned together, so nothing leaks between handoffs.',
  },
  {
    id: 'honest-proof',
    title: 'Honest proof',
    description: 'We label client work and internal ventures clearly, and we do not publish numbers we cannot stand behind.',
  },
];

export const FAQ_SECTION = {
  eyebrow: 'FAQ',
  headline: 'Questions buyers ask before they commit.',
};

export const FAQS: FAQItem[] = [
  {
    id: 'start',
    question: 'Where do we start?',
    answer:
      'With a diagnosis. Tell us what you sell, where buyers come from and how enquiries and payment work today. We name the first leak and the smallest useful build to fix it.',
  },
  {
    id: 'website',
    question: 'Do I need a new website?',
    answer:
      'Not always. Sometimes the fix is a clearer offer, one order page, a payment link or a follow up sequence. We recommend the build the buyer path needs, not the biggest build we can sell.',
  },
  {
    id: 'timeline',
    question: 'How long does a build take?',
    answer:
      'It depends on scope and how ready your offer, content and payment details are. After diagnosis we give a defined scope and timeline before work starts.',
  },
  {
    id: 'ads',
    question: 'Should I run ads first?',
    answer:
      'Usually no. Ads send more people into the same leak. Fix the offer and the road to payment first, then paid traffic has somewhere profitable to land.',
  },
  {
    id: 'after-launch',
    question: 'What happens after launch?',
    answer:
      'We can help you measure where buyers drop off, improve the page and follow up, and add automation only where the process is already clear.',
  },
];

export const SERVICES_PAGE = {
  eyebrow: 'Services',
  headlineLines: ['One buyer path.', 'Built in the right order.'],
  lead: 'Strategy decides the path. Design earns trust. The build ships it. Follow up and measurement keep revenue from leaking after the click.',
  ctaHeadline: 'Not sure where your path leaks?',
  ctaBody:
    'Start with a diagnosis. We will name the first leak and the smallest useful next build.',
  cta: 'Start with a diagnosis',
};

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'diagnose',
    title: '1. Diagnose the leak',
    description: 'We trace attention, offer, enquiry, payment and follow up to find where buyers drop off.',
    items: ['Buyer path audit', 'Offer clarity', 'Payment path review', 'Follow up review'],
  },
  {
    id: 'funnel',
    title: '2. Design the funnel',
    description: 'Funnel strategy decides the sequence. Design makes each step clear, credible and easy on a phone.',
    items: ['Sales funnel strategy', 'Landing and order pages', 'Brand presentation', 'Copy structure'],
  },
  {
    id: 'build',
    title: '3. Build the system',
    description: 'We ship the website, order flow, automation and AI assisted workflows the process actually needs.',
    items: ['Websites', 'Web applications', 'WhatsApp and email follow up', 'AI workflows', 'Hosting and care'],
  },
  {
    id: 'improve',
    title: '4. Measure and improve',
    description: 'After launch, we watch where buyers hesitate and improve the step that matters most.',
    items: ['Conversion review', 'Analytics setup', 'Page improvements', 'Automation upgrades'],
  },
];

export const ABOUT = {
  eyebrow: 'About Ctop',
  headlineLines: ['Attention is not income.', 'Systems turn one into the other.'],
  body: [
    'Ctop Digital helps African entrepreneurs, SMEs and builders connect offer, funnel, design, payment and follow up into one buyer path.',
  ],
  primaryCta: 'Start a Conversation',
  secondaryCta: 'View Our Work',

  storyEyebrow: 'How We Think',
  storyHeadline: 'We Started With Problems, Not Pixels.',
  storyContrast: {
    before: 'Most digital agencies begin with design.',
    after: 'We begin with understanding the business.',
  },
  storyBody:
    'Before we recommend a website, launch a campaign, redesign a brand, or implement new technology, we first ask a simple question:',
  storyQuote: 'What problem are we actually solving?',
  storyPunch:
    'Because a beautifully designed solution to the wrong problem is still the wrong solution.',
  storyClose: [
    "That belief has shaped every engagement we've taken on, from growing startups to established organizations looking to modernize, scale, and compete in a digital-first world.",
    "Today, Ctop helps ambitious businesses connect strategy, technology, marketing, and execution into one integrated growth system, because sustainable growth is never the result of isolated projects. It's the result of connected thinking.",
  ],

  beliefEyebrow: 'Our Belief',
  beliefHeadline: 'Technology Only Creates Value When It Solves Real Business Problems.',
  manifestoLines: [
    "We don't sell websites.",
    'We build connected digital growth systems.',
  ],
  beliefSupportIntro:
    'Every website. Every campaign. Every brand. Every automation. Every decision.',
  beliefSupport:
    'Should move your business forward. If it does not create measurable business value, it does not belong.',

  diagramEyebrow: 'How Growth Connects',
  diagramHeadline: 'One System. Many Moving Parts.',
  diagramBody: 'Hover each node. Strategy, brand, product, and marketing only work when they talk to each other.',

  differenceEyebrow: 'Why Ctop',
  differenceHeadline: 'Different Thinking. Better Outcomes.',
  differences: [
    {
      id: 'strategy',
      title: 'Strategy Before Execution',
      description:
        'Technology without strategy creates activity, not growth. Every engagement begins by understanding your business, your market, and your objectives before we recommend solutions.',
    },
    {
      id: 'systems',
      title: 'Systems Thinking',
      description:
        'Most agencies deliver isolated projects. We build connected ecosystems where strategy, branding, websites, marketing, AI, automation, and analytics work together. Because businesses grow through systems, not silos.',
    },
    {
      id: 'partnership',
      title: 'Long-Term Partnership',
      description:
        "Our work doesn't end at launch. We stay focused on continuous improvement, optimization, and helping your business evolve as markets change.",
    },
  ],

  visionEyebrow: 'Vision',
  visionTitle: 'Building the Future of Digital Growth.',
  vision:
    'To become the trusted partner organizations turn to when growth demands more than marketing. It demands strategy, technology, and connected systems working together.',
  missionEyebrow: 'Mission',
  missionTitle: 'Helping Businesses Build Smarter.',
  mission:
    'To help ambitious organizations design connected digital ecosystems that generate measurable growth, create remarkable customer experiences, and build lasting competitive advantage.',

  valuesEyebrow: 'Our Values',
  valuesHeadline: 'Principles That Guide Every Decision.',
  valuesDescription:
    "These aren't words on a wall. They're standards that shape every strategy, every recommendation, and every project we deliver.",
  featuredValues: ['clarity', 'excellence', 'innovation', 'partnership'] as const,

  proofEyebrow: 'How we work',
  proofHeadline: 'Clear process. Honest labels. No invented proof.',
  proofStats: [],

  approachEyebrow: 'How We Work',
  approachHeadline: 'Every Engagement Follows the Same Proven Process.',
  approachSteps: [
    { id: 'discover', title: 'Discover', description: 'Understand the business.' },
    { id: 'strategize', title: 'Strategize', description: 'Design the roadmap.' },
    { id: 'build', title: 'Build', description: 'Create digital systems.' },
    { id: 'launch', title: 'Launch', description: 'Deploy with confidence.' },
    { id: 'optimize', title: 'Optimize', description: 'Measure, refine, and improve continuously.' },
  ],

  ctaEyebrow: "Let's Build What's Next",
  ctaHeadlineLines: [
    "The Right Digital Partner Doesn't Just Deliver Projects.",
    'They Help Build Momentum.',
  ],
  ctaBody: [
    "If you're looking for a team that combines strategy, technology, design, marketing, and execution into one connected growth system, we'd love to start the conversation.",
    "Let's build something that creates lasting business value.",
  ],
  ctaPrimary: 'Start with a diagnosis',
  ctaSecondary: 'View Our Work',
};

export const VALUES: ValueItem[] = [
  {
    id: 'clarity',
    title: 'Clarity',
    description:
      'Complexity rarely creates value. Clarity does. We simplify ideas, systems, and customer experiences so businesses can move faster with confidence.',
  },
  {
    id: 'excellence',
    title: 'Excellence',
    description:
      "Good enough doesn't build remarkable companies. We pursue craftsmanship because details create trust.",
  },
  {
    id: 'innovation',
    title: 'Innovation',
    description:
      "Innovation isn't following trends. It's discovering better ways to solve meaningful business problems.",
  },
  {
    id: 'integrity',
    title: 'Integrity',
    description:
      'We choose honesty over convenience. Long-term partnerships are built through transparency and trust.',
  },
  {
    id: 'growth',
    title: 'Growth',
    description:
      "Every recommendation should move the business forward. If it doesn't create measurable value, we challenge it.",
  },
  {
    id: 'partnership',
    title: 'Partnership',
    description:
      "We don't see ourselves as vendors. We become an extension of your team, invested in your success.",
  },
  {
    id: 'execution',
    title: 'Execution',
    description:
      'Ideas are only valuable when they are implemented with discipline and consistency.',
  },
];

export const CONTACT = {
  eyebrow: 'Contact',
  headline: 'Tell us where revenue is leaking.',
  headlineLines: ['Tell us where', 'revenue is leaking.'],
  lead: 'Answer four questions. We will reply with the first leak we see and the smallest useful next step.',
  body: 'Tell us what you sell, where buyers come from, how payment happens and where enquiries get stuck. That is enough to start a useful conversation.',
};

export const CTA = {
  headline: 'Fix the leak before you buy more attention.',
  body: 'Send the diagnosis form and we will name the first break in your buyer path, then recommend the smallest build that fixes it.',
  button: 'Start with a diagnosis',
};

