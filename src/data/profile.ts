export interface Holding {
  id: string;
  company: string;
  role: string;
  years: string;
  location: string;
  outcome: string;
  summary: string;
  highlights: string[];
}

export interface CaseFile {
  id: string;
  company: string;
  years: string;
  title: string;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  resources?: Array<{ label: string; href: string }>;
  brief: {
    role: string;
    challenge: string;
    approach: string[];
    outcome: string;
  };
}

export const profile = {
  name: 'Oktay Elipek',
  title: 'Oktay Elipek | Senior Product Designer',
  description:
    'Senior Product Designer in Amsterdam with 14+ years across fintech, e-commerce, and mobile. Building AI-ready design systems, DESIGN.md specs, and agent skill files.',
  location: 'Amsterdam',
  email: 'oktayelipek@gmail.com',
  phone: '+31 0619367190',
  phoneHref: '+310619367190',
  websiteUrl: 'https://okti.design',
  linkedinUrl: 'https://www.linkedin.com/in/oktayelipek/',
  mediumUrl: 'https://medium.com/@oktayelipek',

  cases: [
    {
      id: 'btcturk-origon-ai-system',
      company: 'BtcTurk · Origon (via Okti)',
      years: '2023-2026',
      title: 'An AI-readable design system for crypto, stocks, and global products',
      image: '/work/origon.png',
      imageAlt:
        'Live Origon UI component examples including buttons, charts, gauges, icons, and controls',
      imageWidth: 832,
      imageHeight: 651,
      resources: [
        { label: 'Explore Origon UI', href: 'https://origon.vercel.app/' },
        { label: 'Read the AI agent skills', href: 'https://origon.vercel.app/skills' },
      ],
      brief: {
        role: 'Product Designer, BtcTurk design system (via Okti, Amsterdam)',
        challenge:
          'BtcTurk’s system had to support Kripto, Hisse, and Global products in both dark and light themes. To bring AI into design and implementation workflows, the system’s rules also needed to be usable beyond Figma.',
        approach: [
          'Documented foundations and component behavior in Origon UI, with six brand and theme modes and a browsable catalog of components and product modules.',
          'Created focused AI agent skills for using the design system, building Figma designs, and keeping documentation in sync.',
          'Made Figma the canonical design source and instructed agents to follow checked pages, reuse existing patterns, and record gaps instead of inventing variants.',
        ],
        outcome:
          'Delivered a browsable design system and scoped agent instructions, giving designers, engineers, and AI tools a shared reference for applying BtcTurk’s design rules.',
      },
    },
    {
      id: 'tinyman-dex-system',
      company: 'Tinyman (Hipo)',
      years: '2021-2023',
      title: 'Design system and DeFi swap flows for Algorand DEX',
      image: '/work/tinyman.png',
      imageAlt:
        'Tinyman design system components: Opt-in ALGO transaction states, swap buttons, liquidity removal slider, and button matrix',
      imageWidth: 1024,
      imageHeight: 517,
      brief: {
        role: 'Product Designer, Design System and Web3 UX (Hipo)',
        challenge:
          'Decentralized exchanges ask users to sign multi-step blockchain actions like asset opt-ins, swaps, and liquidity changes. When transaction states are unclear, people hesitate or abandon the flow.',
        approach: [
          'Built a UI component library covering swap actions, button states, toggles, and liquidity sliders.',
          'Designed clear transaction status cards for ALGO opt-ins and swaps, including pending progress, confirmation with an AlgoExplorer link, and error states.',
          'Used tabular numerals and direct visual hierarchy so token amounts and pool percentages stay readable.',
        ],
        outcome:
          'Shipped a consistent DeFi interface and reusable component set across Tinyman web.',
      },
    },
    {
      id: 'meld-gold-mobile',
      company: 'Meld Gold (Hipo)',
      years: '2021-2023',
      title: 'Mobile trading and portfolio app for tokenized gold and crypto',
      image: '/work/meld-gold.png',
      imageAlt:
        'Meld Gold iOS screens showing live Bitcoin market price chart, total portfolio balance with Meld Gold and Meld Silver, and Buy/Sell Crypto and Bullion action sheet',
      imageWidth: 1024,
      imageHeight: 518,
      brief: {
        role: 'Product Designer, Mobile Fintech (Hipo)',
        challenge:
          'People holding both crypto and tokenized precious metals (Meld Gold MCAU, Meld Silver MCAG) needed a straightforward mobile app to check prices, track balances, and move between crypto and bullion.',
        approach: [
          'Designed interactive market price charts with timeframe filters (1H, 1D, 1W, 1M, ALL) and scrubbable price points.',
          'Organized the portfolio screen around total balance, profit change, and direct Buy/Sell actions across Bitcoin, Meld Gold, and Meld Silver.',
          'Grouped transaction choices into a single bottom sheet separating Buy Crypto, Sell Crypto, and Buy Bullion.',
        ],
        outcome:
          'Shipped a clear mobile trading app connecting digital assets with physical gold and silver.',
      },
    },
    {
      id: 'iyzico-checkout-system',
      company: 'iyzico',
      years: '2019-2020',
      title: 'Payment system and checkout across 40,000+ e-commerce sites',
      brief: {
        role: 'Product Designer, Payments and Design System',
        challenge:
          'Three payment products (Checkout Form across 40,000+ merchant websites, Pay with iyzico, and iyzico Wallet) needed a shared visual foundation and predictable interaction patterns.',
        approach: [
          'Contributed components and visual guidelines to iyzico design system across multiple payment products.',
          'Worked on Checkout Form interactions where clear input validation and trust cues directly affect payment completion.',
          'Designed wallet payment flows focused on unbanked and underbanked shoppers buying online.',
        ],
        outcome:
          'Shared design system foundations supporting payment experiences on more than 40,000 e-commerce websites.',
      },
    },
    {
      id: 'hipo-pera-originals',
      company: 'Pera Wallet & Originals Only (Hipo)',
      years: '2020-2023',
      title: 'Mobile crypto wallet and brand visual systems',
      brief: {
        role: 'Product Designer, Visual Systems and Web3 (Hipo)',
        challenge:
          'Crypto wallets and consumer apps often overwhelm new users when visual structure and brand language are inconsistent.',
        approach: [
          'Contributed to Pera Wallet (Algorand mobile wallet) with cleaner mobile flows and updated visual direction.',
          'Designed interfaces for Originals Only aligned with client brand identity.',
          'Worked directly with distributed engineers across Spain and remote teams.',
        ],
        outcome:
          'Launched updated mobile and web experiences for Pera Wallet and Originals Only.',
      },
    },
    {
      id: 'n11-market11-conversion',
      company: 'n11.com',
      years: '2015-2018',
      title: 'Redesigning Market11 around real buying behavior',
      brief: {
        role: 'UI & UX Designer, E-Commerce Marketplace',
        challenge:
          'Shoppers across apparel, electronics, and homeware ran into friction during product comparison and purchase steps.',
        approach: [
          'Reviewed user behavior data and attitudes together with UX researchers and product managers.',
          'Redesigned Market11 buying flows with interactive prototypes and motion specs before engineering handoff.',
          'Ran ongoing usability tests and iterations based on validated learning.',
        ],
        outcome:
          'Buying flow changes increased Market11 conversion rate by 20%.',
      },
    },
    {
      id: 'weekcal-apple-platforms',
      company: 'WeekCal B.V.',
      years: '2018-2019',
      title: 'App Store Editor’s Pick across iOS and macOS',
      brief: {
        role: 'UI & UX Designer, iOS and macOS (Amsterdam)',
        challenge:
          'Heavy calendar users needed consistent speed and clarity across both iOS and a new Mac app.',
        approach: [
          'Contributed to the design and refinement of the WeekCal Mac application.',
          'Shipped usability improvements across the iOS app based on daily user habits.',
          'Improved visual clarity and cross-platform consistency across Apple devices.',
        ],
        outcome:
          'Featured App and Editor’s Pick on the Apple App Store.',
      },
    },
  ] as CaseFile[],

  holdings: [
    {
      id: 'okti',
      company: 'Okti',
      role: 'Product Designer',
      years: 'Dec 2023 - Nov 2026',
      location: 'Amsterdam Area, NL',
      outcome: 'Clients: BtcTurk, Flowla | AI-ready design systems',
      summary:
        'Worked with BtcTurk and Flowla on AI adaptation by pairing shared Figma design systems with DESIGN.md specs and agent skill files so teams can generate consistent interfaces with AI.',
      highlights: [
        'Built AI-ready design systems for BtcTurk and Flowla, including DESIGN.md specs and agent skill files for AI-assisted UI work.',
        'Standardized Figma file structures and plugin workflows to simplify onboarding and keep designers and AI tools aligned.',
        'Partnered with product teams to turn user research findings into shipped UI improvements, reducing rework.',
        'Used AI for concept exploration, research synthesis, and prototyping, taking selected ideas from concept to live product.',
      ],
    },
    {
      id: 'hipo',
      company: 'Hipo',
      role: 'Product Designer',
      years: 'Dec 2020 - May 2023',
      location: 'Spain / Remote',
      outcome: 'Tinyman, Meld Gold, Pera Wallet, Originals Only',
      summary:
        'Worked at Hipo, a design and development agency, shipping mobile and web interfaces across DeFi, tokenized assets, wallets, and consumer products.',
      highlights: [
        'Designed UI components and transaction flows for Tinyman (Algorand DEX), including swaps, liquidity controls, and status feedback.',
        'Designed mobile trading, portfolio, and bullion purchase flows for Meld Gold.',
        'Contributed to Pera Wallet and Originals Only, keeping product design aligned with brand identity and engineering.',
      ],
    },
    {
      id: 'iyzico',
      company: 'iyzico',
      role: 'Product Designer',
      years: 'Aug 2019 - Oct 2020',
      location: 'Istanbul, Türkiye',
      outcome: '40,000+ merchant websites',
      summary:
        'Contributed to iyzico design system and visual language while working across core checkout and consumer wallet products.',
      highlights: [
        'Contributed components and visual guidelines to iyzico design system across multiple payment products.',
        'Checkout Form: worked on the payment experience used by 40,000+ e-commerce websites.',
        'Pay with iyzico: contributed to an additional checkout option giving merchants more payment flexibility.',
        'iyzico Wallet: worked on a payment product focused on access for unbanked and underbanked users.',
      ],
    },
    {
      id: 'weekcal',
      company: 'WeekCal B.V.',
      role: 'UI & UX Designer',
      years: 'Nov 2018 - Apr 2019',
      location: 'Amsterdam, Netherlands',
      outcome: 'App Store Featured & Editor’s Pick',
      summary:
        'Improved cross-platform usability across WeekCal iOS and macOS apps in Amsterdam.',
      highlights: [
        'Helped improve product visibility and UX, leading to Featured App and Editor’s Pick recognition on the App Store.',
        'Contributed to designing and refining the native Mac application.',
        'Shipped iOS usability tweaks to keep the experience consistent across devices.',
      ],
    },
    {
      id: 'n11',
      company: 'n11.com',
      role: 'UI & UX Designer',
      years: 'Nov 2015 - Sep 2018',
      location: 'Istanbul, Türkiye',
      outcome: '+20% conversion rate on Market11',
      summary:
        'Improved core shopping and buying flows on one of the largest e-commerce marketplaces in Türkiye.',
      highlights: [
        'Redesigned Market11 based on user behavior analysis.',
        'Buying flow improvements increased conversion rate by 20%.',
        'Built interactive prototypes and motion specs for engineering.',
        'Iterated with UX researchers through regular usability testing.',
      ],
    },
    {
      id: 'userspots',
      company: 'Userspots',
      role: 'Mobile UI & UX Designer',
      years: 'Jan 2015 - Nov 2015',
      location: 'Istanbul, Türkiye',
      outcome: 'Banking, ATM, Smart TV, e-commerce',
      summary:
        'Worked in a multidisciplinary UX agency turning research findings into interactive concepts for enterprise clients.',
      highlights: [
        'Collaborated with UX researchers to turn user requirements into prototypes and client presentations.',
        'Designed banking, finance, marketplace, and e-commerce apps.',
        'Designed non-standard interfaces including ATMs, Smart TVs, Smartboards, and 3D printers.',
      ],
    },
    {
      id: 'innovationbox',
      company: 'InnovationBox',
      role: 'Mobile UI & UX Designer',
      years: 'Apr 2013 - Jan 2015',
      location: 'Istanbul, Türkiye',
      outcome: 'Konvert, Passlocker, Avea mobile concepts',
      summary:
        'Designed native mobile utilities and telecom concepts at a mobile design studio.',
      highlights: [
        'Designed Konvert, a unit converter app for iOS.',
        'Redesigned Passlocker, a password manager adapted to flat iOS design patterns.',
        'Created mobile application concepts for Avea telecommunications.',
      ],
    },
    {
      id: 'egnity',
      company: 'egnity',
      role: 'UI Designer',
      years: 'Jan 2012 - Mar 2013',
      location: 'Istanbul, Türkiye',
      outcome: 'E-commerce web, apps and branding',
      summary:
        'Started my design career working on e-commerce websites, mobile apps, corporate sites, and brand identities.',
      highlights: [
        'Designed e-commerce web and mobile app interfaces.',
        'Designed corporate websites and visual branding.',
      ],
    },
  ] as Holding[],
};
