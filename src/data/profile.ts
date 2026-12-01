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
  brief: {
    role: string;
    challenge: string;
    approach: string[];
    outcome: string;
  };
}

export const profile = {
  name: 'Oktay Elipek',
  title: 'Oktay Elipek — Senior Product Designer · AI-Ready Design Systems',
  description:
    'Senior Product Designer in Amsterdam with 14+ years across fintech, e-commerce, and mobile. Building AI-ready design systems, DESIGN.md specs, and agent skill environments.',
  location: 'Amsterdam',
  email: 'oktayelipek@gmail.com',
  phone: '+31 0619367190',
  phoneHref: '+310619367190',
  websiteUrl: 'https://okti.design',
  linkedinUrl: 'https://www.linkedin.com/in/oktayelipek/',
  mediumUrl: 'https://medium.com/@oktayelipek',

  cases: [
    {
      id: 'tinyman-dex-system',
      company: 'Tinyman (Hipo)',
      years: '2021–23',
      title: 'Design system & DeFi swap flows for Algorand’s DEX',
      image: '/work/tinyman.png',
      imageAlt:
        'Tinyman design system components: Opt-in ALGO transaction states, swap buttons, liquidity removal slider, and button matrix',
      imageWidth: 1024,
      imageHeight: 517,
      brief: {
        role: 'Product Designer · Design System & Web3 UX (Hipo)',
        challenge:
          'Decentralized exchanges require users to sign multi-step blockchain actions like asset opt-ins, swaps, and liquidity adjustments—where ambiguous states immediately break trust.',
        approach: [
          'Built a scalable UI component library covering swap actions, multi-state button systems, toggles, and precision liquidity sliders.',
          'Designed clear transaction feedback states (pending progress, confirmation with AlgoExplorer link, and recoverable error states) for ALGO opt-ins and swaps.',
          'Balanced a distinct, approachable brand palette with high-legibility tabular numbers for token amounts and pool percentages.',
        ],
        outcome:
          'Shipped a cohesive DeFi interface and reusable component foundation across Tinyman’s web experience.',
      },
    },
    {
      id: 'meld-gold-mobile',
      company: 'Meld Gold (Hipo)',
      years: '2021–23',
      title: 'Mobile trading & portfolio app for tokenized gold and crypto',
      image: '/work/meld-gold.png',
      imageAlt:
        'Meld Gold iOS screens showing live Bitcoin market price chart, total portfolio balance with Meld Gold and Meld Silver, and Buy/Sell Crypto and Bullion action sheet',
      imageWidth: 1024,
      imageHeight: 518,
      brief: {
        role: 'Product Designer · Mobile Fintech (Hipo)',
        challenge:
          'Users holding both crypto and tokenized precious metals (Meld Gold MCAU, Meld Silver MCAG) needed a calm, familiar mobile experience to track market prices, monitor equity, and switch effortlessly between crypto and bullion.',
        approach: [
          'Designed interactive market-price charts with clear timeframe switches (1H, 1D, 1W, 1M, ALL) and scrubbable price callouts.',
          'Structured the portfolio home around total balance, real-time profit indicators, and quick Buy/Sell entry points across Bitcoin, Meld Gold, and Meld Silver.',
          'Simplified complex transaction paths into a focused bottom action sheet separating Buy Crypto, Sell Crypto, and Buy Bullion.',
        ],
        outcome:
          'Delivered a clean, trustworthy mobile trading experience connecting digital assets and physical bullion.',
      },
    },
    {
      id: 'iyzico-checkout-system',
      company: 'iyzico',
      years: '2019–20',
      title: 'Payment system & checkout powering 40,000+ e-commerce sites',
      brief: {
        role: 'Product Designer · Payments & Design System',
        challenge:
          'Multiple payment surfaces—embedded Checkout Form across 40,000+ merchant websites, Pay with iyzico, and iyzico Wallet—needed a coherent visual language and trustworthy interaction model without slowing merchant adoption.',
        approach: [
          'Contributed shared UI components and visual-language tokens to unify checkout, alternative payment methods, and wallet experiences.',
          'Refined high-trust Checkout Form interactions where clarity and error prevention directly affect shopper completion.',
          'Designed accessible wallet payment flows tailored to unbanked and underbanked shoppers entering online commerce.',
        ],
        outcome:
          'A unified design system foundation powering three flagship fintech surfaces across 40,000+ e-commerce websites in Türkiye.',
      },
    },
    {
      id: 'btcturk-flowla-ai-systems',
      company: 'BtcTurk & Flowla (via Okti)',
      years: '2023–26',
      title: 'AI-ready design systems, DESIGN.md specs & AI adaptation',
      brief: {
        role: 'Product Designer · Clients: BtcTurk, Flowla (via Okti, Amsterdam)',
        challenge:
          'Adopting AI for UI generation across fintech and B2B SaaS products quickly leads to visual drift and off-brand screens when design rules live only inside static Figma libraries.',
        approach: [
          'Partnered with BtcTurk and Flowla to drive AI adaptation across design and product workflows—establishing shared design systems paired with machine-readable DESIGN.md specs and reusable agent skill files.',
          'Standardized Figma file architectures and plugin workflows so designers and AI environments operate from the exact same component, token, and spacing rules.',
          'Embedded AI across concept exploration, research synthesis, and rapid prototyping to help teams move selected ideas from concept to live product.',
        ],
        outcome:
          'Delivered repeatable AI-ready design environments for BtcTurk and Flowla that lower friction for AI UI generation, reduce design rework, and support long-term AI adaptation.',
      },
    },
    {
      id: 'hipo-pera-originals',
      company: 'Pera Wallet & Originals Only (Hipo)',
      years: '2020–23',
      title: 'Mobile crypto wallet & brand-led visual systems',
      brief: {
        role: 'Product Designer · Visual Systems & Web3 (Hipo)',
        challenge:
          'Web3 wallets and brand-led consumer apps require approachable visual clarity without overwhelming everyday users.',
        approach: [
          'Contributed to Pera Wallet (Algorand’s mobile wallet), aligning approachable mobile interactions with a crisp rebranded visual identity.',
          'Crafted visual solutions for Originals Only closely tied to brand identity and client goals.',
          'Collaborated tightly with distributed engineering teams across Spain and remote squads.',
        ],
        outcome:
          'Shipped distinct, brand-aligned mobile and web products across global web3 and consumer audiences.',
      },
    },
    {
      id: 'n11-market11-conversion',
      company: 'n11.com',
      years: '2015–18',
      title: 'Redesigning Market11 around real buying behavior',
      brief: {
        role: 'UI & UX Designer · E-Commerce Marketplace',
        challenge:
          'High-traffic marketplace shoppers faced unnecessary friction during product evaluation and checkout across diverse categories (apparel, electronics, homeware).',
        approach: [
          'Analyzed real user behaviors and purchasing attitudes in partnership with UX researchers and product managers.',
          'Redesigned Market11 user flows with interactive prototypes and motion specifications to validate improvements before engineering build.',
          'Iterated continuously through validated-learning cycles grounded in usability tests and funnel analytics.',
        ],
        outcome:
          'Buying-process improvements drove a measurable +20% increase in conversion rate on Market11.',
      },
    },
    {
      id: 'weekcal-apple-platforms',
      company: 'WeekCal B.V.',
      years: '2018–19',
      title: 'App Store Editor’s Pick across iOS & macOS',
      brief: {
        role: 'UI & UX Designer · iOS & macOS (Amsterdam)',
        challenge:
          'Power-user calendar workflows needed to feel effortless across both touch-first iOS devices and desktop macOS without sacrificing WeekCal’s signature density.',
        approach: [
          'Contributed to the design and refinement of WeekCal’s native macOS desktop application.',
          'Shipped focused iOS usability and visual refinements aligned with Apple Human Interface Guidelines and daily user habits.',
          'Elevated app visibility, onboarding polish, and cross-platform consistency.',
        ],
        outcome:
          'Recognized by Apple as both a Featured App and Editor’s Pick on the App Store.',
      },
    },
  ] as CaseFile[],

  holdings: [
    {
      id: 'okti',
      company: 'Okti',
      role: 'Product Designer',
      years: 'Dec 2023 – Nov 2026',
      location: 'Amsterdam Area, NL',
      outcome: 'Clients: BtcTurk, Flowla · AI-adapted design environments',
      summary:
        'Partnered with BtcTurk and Flowla as clients to drive AI adaptation—pairing shared Figma design systems and tokens with DESIGN.md specs and agent skill files so teams can generate consistent, on-brand interfaces with AI.',
      highlights: [
        'Led AI adaptation engagements for BtcTurk and Flowla by establishing AI-ready design systems paired with machine-readable DESIGN.md guidelines and reusable agent skill files.',
        'Standardized Figma file structures and plugin workflows to align human designers and AI coding environments around a single source of truth.',
        'Partnered with product squads to translate user research into shipped improvements—reducing rework and freeing time for research and iteration.',
        'Integrated AI across concept exploration, research synthesis, and rapid prototyping to take selected ideas from concept to live product.',
      ],
    },
    {
      id: 'hipo',
      company: 'Hipo',
      role: 'Product Designer',
      years: 'Dec 2020 – May 2023',
      location: 'Spain / Remote',
      outcome: 'Tinyman, Meld Gold, Pera Wallet & Originals Only',
      summary:
        'Designed high-craft visual systems and end-to-end mobile & web experiences at a specialized design and engineering studio across web3 DEXs, wallets, tokenized commodities, and consumer apps.',
      highlights: [
        'Designed UI components and interaction states for Tinyman, Algorand’s decentralized exchange (swap flows, liquidity sliders, transaction status system).',
        'Designed mobile trading, portfolio, and bullion purchase flows for Meld Gold (tokenized gold & silver).',
        'Contributed to Pera Wallet and Originals Only, aligning visual craft closely with brand identity and engineering execution.',
      ],
    },
    {
      id: 'iyzico',
      company: 'iyzico',
      role: 'Product Designer',
      years: 'Aug 2019 – Oct 2020',
      location: 'Istanbul, Türkiye',
      outcome: '40,000+ merchant websites',
      summary:
        'Shaped the shared payment design language and worked across core merchant checkout and consumer wallet products serving Türkiye’s e-commerce economy.',
      highlights: [
        'Contributed to iyzico’s design system and visual language, unifying foundations across multiple payment products.',
        'Checkout Form: refined the embedded payment experience trusted by 40,000+ e-commerce websites.',
        'Pay with iyzico: contributed to an alternative checkout method expanding merchant payment flexibility.',
        'iyzico Wallet: designed payment flows aimed at expanding access for unbanked and underbanked users.',
      ],
    },
    {
      id: 'weekcal',
      company: 'WeekCal B.V.',
      role: 'UI & UX Designer',
      years: 'Nov 2018 – Apr 2019',
      location: 'Amsterdam, Netherlands',
      outcome: 'App Store Featured & Editor’s Pick',
      summary:
        'Refined a beloved productivity app across Apple platforms in Amsterdam, elevating visual clarity and cross-device ergonomics.',
      highlights: [
        'Played a key role in elevating product visibility and UX, earning Featured App and Editor’s Pick recognition on the Apple App Store.',
        'Contributed to the design and refinement of the native macOS application.',
        'Shipped targeted iOS usability improvements to create a cohesive cross-platform experience.',
      ],
    },
    {
      id: 'n11',
      company: 'n11.com',
      role: 'UI & UX Designer',
      years: 'Nov 2015 – Sep 2018',
      location: 'Istanbul, Türkiye',
      outcome: '+20% conversion rate on Market11',
      summary:
        'Led behavioral UX improvements across one of Türkiye’s largest online marketplaces, bridging user insights, motion prototyping, and conversion performance.',
      highlights: [
        'Redesigned the Market11 shopping experience grounded in real user behavior research.',
        'Buying-process optimization drove a +20% increase in conversion rate.',
        'Delivered interactive prototypes and motion specifications for engineering handoff.',
        'Iterated continuously via validated learning loops alongside designers and UX researchers.',
      ],
    },
    {
      id: 'userspots',
      company: 'Userspots',
      role: 'Mobile UI & UX Designer',
      years: 'Jan 2015 – Nov 2015',
      location: 'Istanbul, Türkiye',
      outcome: 'Banking, ATM, Smart TV & e-commerce',
      summary:
        'Worked inside a multidisciplinary UX consultancy turning field research into accessible digital concepts across finance, retail, and physical hardware interfaces.',
      highlights: [
        'Collaborated directly with UX researchers to translate research insights into interactive concepts and client presentations.',
        'Designed banking & finance apps, marketplace interfaces, and e-commerce experiences.',
        'Tackled non-standard hardware canvases including ATM UIs, Smart TV apps, Smartboards, and 3D printer interfaces.',
      ],
    },
    {
      id: 'innovationbox',
      company: 'InnovationBox',
      role: 'Mobile UI & UX Designer',
      years: 'Apr 2013 – Jan 2015',
      location: 'Istanbul, Türkiye',
      outcome: 'Konvert, Passlocker & Avea mobile concepts',
      summary:
        'Designed native mobile utilities and enterprise telecom concepts during the formative iOS flat-design transition.',
      highlights: [
        'Designed Konvert, a clean unit-conversion utility built for iOS.',
        'Modernized Passlocker, a secure password manager adapted for flat mobile UI principles.',
        'Created the full suite of mobile application concepts for Avea telecommunications.',
      ],
    },
    {
      id: 'egnity',
      company: 'egnity',
      role: 'UI Designer',
      years: 'Jan 2012 – Mar 2013',
      location: 'Istanbul, Türkiye',
      outcome: 'E-commerce web, apps & branding',
      summary:
        'Started my design career building e-commerce storefronts, corporate web platforms, and foundational visual identities.',
      highlights: [
        'Designed e-commerce web and mobile app interfaces.',
        'Crafted corporate websites and visual branding systems for early digital clients.',
      ],
    },
  ] as Holding[],
};
