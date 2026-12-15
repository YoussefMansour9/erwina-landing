# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + three.js, static output (confirmed by the user). No framework. Deployable to any static host; no deploy target chosen yet.

## Users

1. **Shops first.** Grocery stores, kiosks, cafés and offices around the Shabramant distribution centre (Giza) that stock Erwina and are served by Erwina's delivery vans. Their job: decide whether to carry Erwina, know which sizes exist and how they are packed, and reach the company to order or join a van route.
2. **Households second.** Families who want the 18.9 L returnable gallon delivered and exchanged, or who buy cases.

Arabic-speaking Egyptian audience; Arabic is the primary language, English is secondary.

## Product Purpose

A marketing landing page for Erwina (اروينا), an Egyptian bottled-water brand. It introduces the brand, shows its four products, and gives shops and households one clear way to get in touch to order. Success: a visitor understands within seconds what Erwina is, what sizes exist, and taps the order/contact button.

## Positioning

Erwina is a local Egyptian water brand distributed directly by its own vans from a distribution centre in Shabramant, selling cases and a returnable 18.9 L gallon with empty exchange. The direct van route (the same truck visits the shop again, and the gallon is swapped full-for-empty) is the mechanism a national brand on a supermarket shelf cannot claim.

## Operating Context

- Distribution: one DC in Shabramant; vans load in the morning, visit shops along routes, settle in the evening.
- Sales unit: cases for 330 ml, 600 ml and 1.5 L; single units for the 18.9 L gallon, which is returnable (empties exchanged and tracked).
- This landing page is a separate project from the Erwina van-sales system and must not depend on it.

## Capabilities and Constraints

- Products (confirmed): 330 ml, 600 ml, 1.5 L bottles sold in cases; 18.9 L returnable gallon.
- Units per case: UNDECIDED. The van-sales demo seed uses 24 / 20 / 6, but it is not confirmed as the real pack; do not publish counts unless confirmed.
- Prices: none published. The demo prices in the van-sales repo are explicitly illustrative.
- Order/contact: WhatsApp/phone button with a clearly marked placeholder number until the user supplies the real one.
- Water source, mineral analysis, certifications, founding year: UNDECIDED unless research finds them from Erwina's own sources. Never invent them.

## Brand Commitments

- Name: Erwina / اروينا (logo spelling, no hamza).
- Logo: `public/erwina-logo.jpg` (447×447 JPG, white ground): "Erwina" in magenta-purple, "اروينا" in teal, framed by two blue water-splash arcs. Must appear on the 3D bottle label.
- Arabic-first, right-to-left; English as a toggle.
- Use real product photos only if they come from Erwina's own sources; never another brand's assets.

## Evidence on Hand

- Logo file only.
- No testimonials, customer names, sales figures, certifications or press. Do not fabricate them.

## Product Principles

1. Say what it is and how to get it, first: the four sizes and the order button are never more than one scroll away.
2. Local and direct over generic and global: the van route and gallon exchange are the story, not mountain springs.
3. Truth over polish: any fact not confirmed is left out or marked as a placeholder.
4. Fast on a mid-range Android phone on mobile data; the 3D is a gift, never a gate.

## Accessibility & Inclusion

WCAG 2.2 AA. Full RTL correctness. Reduced-motion users get a still bottle. The 3D hero must degrade to a static image without WebGL.
