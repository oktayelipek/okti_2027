# Verve Agency Application: Senior UX/UI Designer (Amsterdam)

Portfolio: https://okti.design
Design Spec & Skill: https://okti.design/DESIGN.md | https://okti.design/SKILL.md

---

## Cover Note (What excites you about this kind of work & why Verve)

Hi Verve team,

Most brand guidelines fall apart the moment they hit a real product screen. A static brand deck looks fine in a pitch, then breaks as soon as a product team has to build a messy error state, a dense dashboard, or a payment flow. That gap between brand identity and working digital product is where I have spent most of the last 14 years.

Reading your posting felt refreshingly honest, especially the part about holding your standard of taste when AI makes it easy to cut corners. That has been my exact focus over the last three years at Okti, working with clients like BtcTurk and Flowla. Everyone wants to move faster with AI right now, but without clear design systems and written rules, AI tools just produce generic screens. So alongside Figma libraries, tokens, and variables, I started writing machine-readable DESIGN.md specs and agent skill files so developers and AI tools actually respect the brand and craft rules. You can see a lightweight version of that on my own site at okti.design (/DESIGN.md and /SKILL.md).

Before that, I worked at Hipo on products where brand personality and product logic had to hold together under real pressure: building the UI component system and swap flows for Tinyman (Algorand DEX), designing the mobile trading app for Meld Gold, and working on Pera Wallet. Earlier, I worked on the design system and Checkout Form at iyzico (40,000+ e-commerce sites), redesigned buying flows at n11.com (+20% conversion), and shipped cross-platform iOS and macOS updates at WeekCal here in Amsterdam (Apple App Store Editor's Pick).

Verve stands out because you work with tech companies at high-stakes moments (like Miro and Flutterwave) and treat digital execution as seriously as the brand concept. I live in Amsterdam, enjoy working in person with creative directors, strategists, and developers, and would love to meet and walk through my work.

Oktay Elipek
oktayelipek@gmail.com | +31 0619367190
https://okti.design

---

## Q1: Walk us through a design system you built. What decisions did you make and why? (Bonus: Loom video)

At Okti, I built shared design systems for clients including BtcTurk and Flowla, and earlier contributed to the payment design system at iyzico (used across 40,000+ e-commerce sites) and the DeFi component library for Tinyman at Hipo.

The biggest mistake I see in design systems is building a museum of 200 components nobody uses. When I set up the systems for BtcTurk and Flowla, I made three deliberate choices:

1. Start from real flows, not an abstract checklist. Instead of designing every hypothetical button variant up front, I audited the screens that caused the most rework (forms, transaction states, tables, modals) and standardized those first.
2. Treat Figma architecture like code. I structured variables (primitives vs. semantic tokens), strict component variants, auto layout rules, and reusable file templates with plugin routines so a designer joining a squad can open a file and immediately know where things live.
3. Make the system readable by AI, not just humans. Teams were starting to prototype with AI tools and drifting off-brand. I paired the Figma libraries with plain DESIGN.md specs and agent skill files covering spacing, typography, states, and explicit anti-patterns. That cut repetitive cleanup and kept design and engineering aligned.

(Tip for Oktay: If you record a 2-minute Loom, open one Figma token/component page + your Tinyman component sheet on okti.design + okti.design/DESIGN.md. Keep it casual and unscripted.)

---

## Q2: Share a project where brand identity and digital execution had to work together. What was your role?

Tinyman (an Algorand decentralized exchange I worked on at Hipo) and Meld Gold are two clear examples, both visible on okti.design.

On Tinyman, DeFi products at the time mostly looked like dark, intimidating trading terminals. Tinyman's brand was intentionally bright, playful, and approachable, with strong greens, yellows, and bold color blocks. My role as Product Designer was turning that personality into a serious financial interface where people were moving real money.

The tension was keeping the brand energy without sacrificing trust during stressful blockchain steps like ALGO opt-ins, swaps, and removing liquidity. I designed the component library, button state matrix, liquidity sliders, and transaction status cards (sending, confirmed with AlgoExplorer links, and failed states). We let the brand colors carry primary actions and framing, while keeping numbers tabular, high-contrast, and calm inside the transaction cards themselves.

On Meld Gold, the challenge was the opposite: making tokenized physical gold and silver sit naturally next to Bitcoin inside one mobile app. I kept the visual tone warm and restrained so switching between crypto charts, portfolio equity, and buying physical bullion felt like one clear product rather than two bolted-together worlds.

---

## Q3: How do you work with developers? What does a good handoff look like for you?

A good handoff starts long before a design is finished. If an engineer sees a flow for the first time when the ticket lands in their sprint, the handoff has already failed.

I pull developers in early while layouts are still rough to check technical constraints, API edge cases, and what already exists in code. When it is time to build, a clean handoff for me means:

- No guessing on states: every component shows default, hover, focus, active, disabled, loading, empty, and error states, plus long-text and small-screen behavior.
- Shared naming: Figma variables, tokens, and component props match what engineering uses in code.
- Clean file hygiene: one clear "Ready for Dev" page with specs and interaction/motion notes, separated from messy exploration canvases.
- Written rules: lately I also pair components with short markdown specs (DESIGN.md / SKILL.md) so developers, and any AI coding assistants they use, get the exact intent without having to chase me on Slack for every padding value.

---

## Q4: Share something you've seen recently that you think is genuinely good. Tell us why.

(Note for Oktay: Feel free to swap this with any specific site, app, poster, or product you genuinely noticed this week so it is 100% your own pick!)

Draft option (Linear / Stripe / Swiss transit / real craft example):

One small thing I keep coming back to is the typography and restraint on sites like Rauno Freiberg's craft archive (rauno.me) and Linear's changelog. What makes them genuinely good is not flashy effects; it is knowing what to leave out. Every interaction has physical weight and clears out of your way the moment it finishes. In a year where half the web looks like the same AI-generated SaaS template packed with gradients and badges, restraint and sharp typographic hierarchy immediately feel human again. That is also something I think a lot about from a typography perspective (I even wrote a Medium piece on the Kiki and Bouba effect in type): the shape of a single typeface sets emotional trust before a visitor reads the headline.
