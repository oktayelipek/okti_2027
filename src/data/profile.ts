export interface Holding {
  id: string;
  company: string;
  role: string;
  years: string;
  location: string;
  outcome: string;
}

export interface CaseFile {
  id: string;
  company: string;
  years: string;
  title: string;
  caseUrl?: string;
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
  githubUrl: 'https://github.com/oktayelipek',
  mediumUrl: 'https://medium.com/@oktayelipek',

  cases: [
    {
      id: 'flowla-ai-revenue',
      company: 'Flowla (via Okti)',
      years: '2024-2026',
      title: 'AI-native B2B revenue platform, REX assistant, and workflow automation',
      caseUrl: '/work/flowla',
      image: '/work/flowla/104.png',
      imageAlt:
        'Flowla B2B Rooms workspace showing saved views, CRM stages, deal scores, and room cards',
      imageWidth: 2560,
      imageHeight: 1536,
      brief: {
        role: 'Product Designer (via Okti, Amsterdam)',
        challenge:
          'Designed core B2B SaaS surfaces for digital sales rooms, deal intelligence (Pulse), visual workflow automation, credit-based billing, and REX, an in-product AI assistant.',
        approach: [
          'Designed REX chat and in-context room editing with preview cards and explicit confirmation controls.',
          'Built Deal Pulse, visual AutoPilot workflow builder, engagement analytics, and AI credit billing screens.',
        ],
        outcome:
          'B2B AI revenue platform, Deal Pulse, AutoPilot workflows, and REX assistant.',
      },
    },
    {
      id: 'btcturk-origon-ai-system',
      company: 'BtcTurk · Origon (via Okti)',
      years: '2023-2026',
      title: 'AI-readable design system across Kripto, Hisse, and Global products',
      caseUrl: '/work/origon',
      image: '/work/origon-overview.png',
      imageAlt:
        'Origon UI documentation homepage showing 37 components, 19 modules, and 6 brand and theme modes across Kripto, Hisse, and Global',
      imageWidth: 1280,
      imageHeight: 800,
      resources: [
        { label: 'Explore Origon UI', href: 'https://origon.vercel.app/' },
        { label: 'AI agent skills', href: 'https://origon.vercel.app/skills' },
      ],
      brief: {
        role: 'Product Designer, BtcTurk design system (via Okti, Amsterdam)',
        challenge:
          'BtcTurk needed one design system for Kripto, Hisse, and Global products in light and dark modes, usable by designers, developers, and AI coding agents.',
        approach: [
          'Documented 37 components and 19 modules in Origon UI across 6 runtime brand and theme modes.',
          'Wrote DESIGN.md specs and three scoped agent skills (origon-ui-system, origon-ui-figma-builder, origon-ui-docs-sync) for Cursor, Claude Code, and OpenCode.',
          'Set up Figma Code Connect so the Figma component library and production codebase stay in sync.',
        ],
        outcome:
          'Designers and developers can prototype and test ideas directly with AI while following the same component rules.',
      },
    },
    {
      id: 'tinyman-dex-system',
      company: 'Tinyman (Hipo)',
      years: '2021-2023',
      title: 'Shared Figma design library for a 5-person design team',
      caseUrl: '/work/tinyman',
      image: '/work/tinyman.png',
      imageAlt:
        'Tinyman design system components: Opt-in ALGO transaction states, swap buttons, liquidity removal slider, and button matrix',
      imageWidth: 1024,
      imageHeight: 517,
      brief: {
        role: 'Product Designer, Design System and Web3 UX (Hipo)',
        challenge:
          'Ended the solo designer setup on Tinyman by building a shared Figma component library so 5 designers could produce consistent outputs across the Algorand DEX.',
        approach: [
          'Structured the Figma library architecture, variants, and reusable components for swaps, toggles, and liquidity sliders.',
          'Designed clear transaction status cards for ALGO opt-ins and swaps: pending progress, confirmation with an AlgoExplorer link, and failed states.',
          'Used tabular numerals and direct visual hierarchy so token amounts and pool shares stay readable.',
        ],
        outcome:
          'Shared Figma library adopted by the 5-person design team across Tinyman web.',
      },
    },
    {
      id: 'meld-gold-mobile',
      company: 'Meld Gold (Hipo)',
      years: '2021-2023',
      title: 'Role-based web platform and iOS app for tokenized gold and crypto',
      caseUrl: '/work/meld-gold',
      image: '/work/meld-gold.png',
      imageAlt:
        'Meld Gold iOS screens showing live Bitcoin market price chart, total portfolio balance with Meld Gold and Meld Silver, and Buy/Sell Crypto and Bullion action sheet',
      imageWidth: 1024,
      imageHeight: 518,
      brief: {
        role: 'Product Designer, Web & Mobile Fintech (Hipo)',
        challenge:
          'Bullion industry participants needed a role-based web dashboard (6 roles) while retail investors needed a simple iOS app to trade tokenized gold, silver, and crypto.',
        approach: [
          'Structured a modular web dashboard adapting across Meld Admin, Dealer, Trade, Refinery, Vault, and Refining roles.',
          'Designed interactive iOS price charts, portfolio views, and a single Buy/Sell Crypto and Bullion action sheet.',
        ],
        outcome:
          'Role-based web platform (6 roles) and native iOS retail trading app.',
      },
    },
    {
      id: 'originals-only',
      company: 'Originals Only (Hipo)',
      years: '2021-2023',
      title: 'NFT marketplace for the Algorand ecosystem',
      caseUrl: '/work/originals-only',
      image: '/work/OriginalsOnly/01.png',
      imageAlt:
        'Originals Only NFT marketplace homepage featuring search bar, Connect Wallet action, and Popular Auctions',
      imageWidth: 3200,
      imageHeight: 2000,
      brief: {
        role: 'Product Designer (Hipo)',
        challenge:
          'Created a playful, discovery-first NFT marketplace for Algorand creators and collectors.',
        approach: [
          'Designed the discovery homepage, creator store shelves, and wallet connection flows.',
        ],
        outcome:
          'Approachable storefront combining editorial typography with clear Web3 discovery.',
      },
    },
    {
      id: 'supaback-open-source',
      company: 'SupaBack (Open Source)',
      years: '2026',
      title: 'Self-hosted automated backup tool for Supabase free-tier users',
      resources: [
        { label: 'View on GitHub', href: 'https://github.com/oktayelipek/supaback' },
      ],
      brief: {
        role: 'Creator, Design & Code (Go, React, SQLite, Docker)',
        challenge:
          'Supabase free-tier projects do not include automated scheduled backups, so developers had to script manual dumps or maintain brittle cron jobs.',
        approach: [
          'Built a self-hosted Docker tool in Go and React 18 that runs scheduled pg_dump database backups and recursive Storage bucket backups.',
          'Designed a web UI for managing cron schedules, retention rules, destinations (local disk, SFTP, S3/MinIO), and browsing or downloading backups without editing config files.',
          'Shipped as a single binary with SQLite and MIT license.',
        ],
        outcome:
          'Open-source tool published on GitHub for developers running Supabase free-tier projects.',
      },
    },
  ] as CaseFile[],

  holdings: [
    {
      id: 'okti',
      company: 'Okti',
      role: 'Product Designer',
      years: '2023 - 2026',
      location: 'Amsterdam',
      outcome: 'BtcTurk (Origon), Flowla · AI-ready design systems & Code Connect',
    },
    {
      id: 'hipo',
      company: 'Hipo',
      role: 'Product Designer',
      years: '2020 - 2023',
      location: 'Remote',
      outcome: 'Tinyman, Meld Gold, Pera Wallet, Originals Only',
    },
    {
      id: 'iyzico',
      company: 'iyzico',
      role: 'Product Designer',
      years: '2019 - 2020',
      location: 'Istanbul',
      outcome: 'Payment design system, Checkout Form (40,000+ stores), iyzico Wallet',
    },
    {
      id: 'weekcal',
      company: 'WeekCal B.V.',
      role: 'UI & UX Designer',
      years: '2018 - 2019',
      location: 'Amsterdam',
      outcome: 'Native iOS & macOS · Apple App Store Featured & Editor’s Pick',
    },
    {
      id: 'n11',
      company: 'n11.com',
      role: 'UI & UX Designer',
      years: '2015 - 2018',
      location: 'Istanbul',
      outcome: 'Market11 buying flow redesign · +20% conversion rate',
    },
    {
      id: 'userspots',
      company: 'Userspots',
      role: 'Mobile UI & UX Designer',
      years: '2015',
      location: 'Istanbul',
      outcome: 'Banking, marketplaces, ATMs, Smart TVs, Smartboards, 3D printers',
    },
    {
      id: 'innovationbox',
      company: 'InnovationBox',
      role: 'Mobile UI & UX Designer',
      years: '2013 - 2015',
      location: 'Istanbul',
      outcome: 'Konvert (iOS), Passlocker, Avea mobile concepts',
    },
    {
      id: 'egnity',
      company: 'egnity',
      role: 'UI Designer',
      years: '2012 - 2013',
      location: 'Istanbul',
      outcome: 'E-commerce web, mobile apps, and visual branding',
    },
  ] as Holding[],
};
