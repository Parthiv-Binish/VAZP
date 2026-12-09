# VAZP Website Redesign — Research, Audit & Design Specification

**Status:** Discovery and design specification completed; implementation not started  
**Date:** 2026-12-09  
**Repository:** https://github.com/Parthiv-Binish/VAZP  
**Product source:** https://vazp.in/  
**Approved direction:** Premium hybrid — editorial storytelling + commerce usability  
**Kerala map direction:** Accurate district-level coverage map; no unverified service pins

---

## 1. Executive decision

VAZP should be redesigned as a **premium local-commerce platform website**, not a generic startup landing page and not a copy of any one commerce app.

The design should combine:

- Editorial composition, expressive typography and carefully selected photography.
- The clarity, predictability and conversion discipline of leading commerce products.
- Product storytelling that makes the four-sided VAZP network understandable.
- A credible Kerala coverage visualization based on geographic data, with service areas highlighted only after VAZP confirms them.

The current website is visually assembled from sections, but it does not yet make the product experience tangible. The redesign must make the visitor understand what VAZP connects, why that matters, and which next step applies to them.

**No React/CSS implementation should begin until the content and operational questions in Section 13 are answered.**

---

## 2. Product understanding and audience

VAZP is positioned as a local-commerce ecosystem connecting four participants:

1. **Customers** — discover nearby shops, browse available products, place local orders and follow delivery progress.
2. **Retailers** — manage products, inventory, orders, billing, invoices, sales and procurement.
3. **Delivery partners** — receive local delivery opportunities, navigate neighbourhood routes and track work/earnings.
4. **Wholesalers** — connect with retailers, share supply information, respond to quotations and support replenishment.

The website must explain two related but different flows:

### Customer fulfilment flow
Local retailer → customer discovers products → order is placed → retailer prepares order → delivery partner fulfils it.

### Retailer supply flow
Wholesaler → retailer discovers supplier / requests quotation → retailer procures stock → products become available to customers.

Do not visually merge wholesale procurement with the consumer delivery journey. They are connected parts of the ecosystem, but they solve different jobs.

### Audience needs

| Audience | Primary question | Content response | Desired next action |
|---|---|---|---|
| Customer | Can I discover useful shops and products nearby? | Local discovery, ordering and delivery journey | Customer interest / app pathway |
| Retailer | Will VAZP help me operate and grow my shop? | Visibility, inventory, orders, billing and procurement tools | Retailer onboarding interest |
| Delivery partner | How does local delivery work? | Delivery requests, routes and earnings workflow | Partner interest |
| Wholesaler | How can I reach and supply more retailers? | Supplier discovery, quotations and replenishment | Wholesale contact / interest |

Avoid one generic CTA for every audience. Use one primary global CTA, then audience-specific actions in the relevant sections.

---

## 3. Reference-platform research

This is a pattern study, not a visual-copy exercise. The goal is to identify the product-design principles that transfer to VAZP.

### 3.1 Flipkart — information architecture and product discovery

**Observed principles**
- Simplify the information architecture and remove legacy navigation clutter.
- Keep navigation predictable so users build familiarity.
- Make browsing product-first and allow relevant category exploration without unnecessary page changes.
- Use strong imagery and media where they help product discovery.
- Support a consistent design system across screen sizes.

**VAZP application**
- Navigation should expose the main audience/product pathways without a long list of generic anchors.
- Use a clear content hierarchy and repeatable page patterns.
- Show the product experience with real or clearly labelled conceptual interface previews.
- Use consistent components, spacing, typography and interaction states.

**Source:** Flipkart Stories, “Digitally Native, Emphatically Indian – Flipkart’s Blueprint for Gen Z” (27 June 2025): https://stories.flipkart.com/gen-z-flipkart-innovation-india

### 3.2 Amazon — trust, relevance and repeat convenience

**Observed principles**
- Help users find relevant products quickly.
- Organize content into related groups rather than presenting an undifferentiated feed.
- Use personalization and past behaviour to make discovery more useful.
- Make repeat purchasing and familiar tasks easy.
- Iterate and test interface changes instead of relying only on aesthetic preference.

**VAZP application**
- Organize the story around user needs: find a shop, discover products, order locally, manage a shop, fulfil a delivery, source stock.
- Use clear proof and process explanations rather than unsupported promotional claims.
- If the live product supports repeat orders or personalized discovery, show it only with approved product evidence.
- Keep each section focused on one user question.

**Source:** About Amazon, “Amazon’s enhanced homepage features make shopping easier and more personalized”: https://www.aboutamazon.com/news/retail/amazon-homepage-redesign-features

### 3.3 Zepto — category discovery and decision support

**Observed principles**
- Fast shopping is not only about speed; users also need help deciding what to buy.
- Category-specific browsing can require different product information and filters.
- Search, category discovery, product comparison and cart behaviour are connected parts of one journey.
- Product cards need to expose decision-critical information without forcing users to open every item.

**VAZP application**
- Explain how VAZP helps a customer discover a local shop and its products, not merely that the platform is “fast”.
- Show a simple discovery-to-order sequence.
- Do not claim delivery-time guarantees unless operationally verified.
- Use real product or shop examples only when permission and data are available.

**Source:** Zepto Tech, “Zepto beyond Groceries: How the grocery app became a shopping destination” (published 2026): https://blog.zepto.com/zepto-beyond-groceries-how-the-grocery-app-became-a-shopping-destination-aabdb373648a

### 3.4 Zomato — intent separation and visual discovery

**Observed principles**
- Separate experiences according to user intent.
- Make search and discovery easy to find.
- Use visual content to help users decide.
- Keep navigation consistent and easy to reach.

**VAZP application**
- Give customers, retailers, delivery partners and wholesalers distinct pathways.
- Use photography to show real local commerce and human context.
- Do not turn every section into a grid of cards; use editorial layouts and process diagrams where they communicate better.
- Keep navigation and CTAs consistent.

**Source:** Zomato Technology, “Introducing our latest iOS App Update”: https://medium.com/zomato-technology/introducing-our-latest-ios-app-update-7c64566f3455

### 3.5 Blinkit — low-friction task completion

**Observed principles**
- Put essential actions such as search and category access where users can find them.
- Keep product information concise and decision-oriented.
- Make cart and checkout progress visible.
- Reduce unnecessary steps between intent and action.

**VAZP application**
- Keep the VAZP homepage's primary message and CTA immediately understandable.
- Avoid ornamental interactions that delay comprehension.
- Use concise feature demonstrations.
- Make role-specific conversion actions obvious.

**Research note:** The Blinkit screen-level reference used in this study is an independent UX teardown, not Blinkit's official design documentation. Treat it as an observational reference, not a source of internal product principles.

**Source:** Independent Blinkit UX analysis: https://assets.nextleap.app/submissions/UXANALYSISCASE-Blinkit-721f30c6-6898-4082-95ae-bb0b60374c90.pdf

### 3.6 Synthesis: what VAZP should adopt

| Principle | VAZP decision |
|---|---|
| Predictable navigation | Short, audience-oriented navigation |
| Product-first storytelling | Demonstrate the four experiences, not just describe them |
| Visual discovery | Use purposeful photography and approved product imagery |
| Intent separation | Distinct customer, retailer, delivery and wholesale pathways |
| Low-friction conversion | One clear primary CTA and role-specific follow-through |
| Trust and transparency | No fake reviews, invented delivery ETAs, fake order states or unverified metrics |
| Iterative design | Review desktop and mobile prototypes before implementation |

---

## 4. Current repository and implementation audit

### 4.1 Technical baseline

Repository currently contains:
- React + Vite + JavaScript.
- A single main page component in `src/App.jsx`.
- A large stylesheet in `src/style.css`.
- `motion/react` for motion.
- `lucide-react` for SVG icons.
- `index.html` for document metadata and font loading.
- Existing product/UX study in `docs/website-study.md`.

There is no visible dedicated component directory, local image/illustration asset library, automated test script, or design-token file in the current repository tree.

### 4.2 Component and content audit

| Area | Current implementation | Problem | Redesign requirement |
|---|---|---|---|
| Header | Wordmark, four anchor links, external CTA | Navigation is generic and some links share the same destination | Clear product/audience information architecture |
| Hero | Large typographic statement plus stock shop photo | Strong headline but weak product explanation; photo is not a product demonstration | Product-led editorial hero with clear value proposition and next action |
| Ecosystem | Four image cards connected by arrows | Feels like four promotional tiles; relationships are not explained | One connected network diagram or carefully composed ecosystem story |
| Story | Two paragraphs about local commerce | Abstract and repetitive | Specific problem → VAZP response → outcome |
| Audience section | Four text columns | Feature descriptions lack visual proof or hierarchy | Distinct pathways with meaningful examples and role-specific CTAs |
| Wholesale | Two node cards and connector | Too schematic and generic | Explain B2B procurement with a real process illustration |
| Kerala | Remote outline image, CSS filter and arbitrary pins | Not a reliable geographic source; markers imply locations without evidence; poor mobile legibility | Accurate geographic coverage visualization with data provenance |
| Order journey | Three clickable steps with hard-coded times | Times appear to be real order data; state is user-clicked, not an honest demo | Clearly labelled illustrative progression with no invented timestamps |
| FAQ | Static HTML details | Some answers are broad and not yet confirmed | Approved answers grouped by audience |
| Closing CTA | Repeated external link | No role-specific intent or confirmation of signup state | Clear, truthful conversion destination |
| Footer | Generic social homepages and placeholder labels | Links may not belong to VAZP | Verified destinations only |

### 4.3 Visual and CSS audit

- The page uses a succession of different section compositions without one strong visual system.
- Several CSS refreshes have been appended to the same stylesheet. Tokens and section rules are overridden later rather than maintained in one canonical location.
- Earlier warm off-white values remain in the stylesheet before later pure-white overrides. This makes future refinement difficult and creates uncertainty about the effective design values.
- The visual language combines stock photography, decorative stamps, handwritten text, icon circles, angled image crops and dark image overlays without a sufficiently consistent rationale.
- The role cards use generic stock photos rather than images that explain the actual VAZP product.
- Several text sizes and captions are too small for a premium, accessible marketing experience.
- The hero image and decorative elements compete with the message instead of demonstrating the product.
- The Kerala map is treated as a decorative image rather than a geographic data visualization.
- The current CSS uses many fixed heights and absolute positions; these need to be reviewed for content resilience at intermediate widths.
- Mobile-specific CSS exists, but responsive quality must be tested at actual viewport widths, not inferred from media queries alone.

### 4.4 Content and trust audit

- The existing page appropriately describes VAZP as a concept/planned ecosystem in places, but this status needs to remain consistent throughout.
- The stage labels include exact times that are not grounded in a live order system. Remove these.
- The FAQ currently says the map is illustrative, which conflicts with the newly selected coverage-map direction. Replace only after service coverage data is confirmed.
- The current site repeats a generic external `vazp.in` link for multiple actions. Verify the correct destination for every CTA.
- Footer social links point to platform homepages, not verified VAZP profiles.
- Do not publish market-size statistics unless the source, date, definition and scope are verified.
- Do not imply that every district in Kerala is currently serviceable.
- Do not show app screenshots or product UI that could be mistaken for a released feature unless approved by the product owner.

### 4.5 Audit priority

**P0 — must resolve before public launch**
- Confirm launch / service coverage.
- Confirm waitlist or onboarding availability and destination.
- Confirm product feature status (live, pilot, planned).
- Remove unsupported order timestamps and service claims.
- Replace placeholder social/contact destinations.
- Make the mobile layout and navigation reliable.

**P1 — redesign foundation**
- Rebuild information architecture.
- Establish design tokens and component patterns.
- Rework hero and ecosystem explanation.
- Create accurate map asset and coverage-data model.
- Establish image art direction.

**P2 — refinement**
- Motion, micro-interactions and scroll transitions.
- SEO and social metadata.
- Performance tuning and cross-browser checks.
- Accessibility audit and content polish.

---

## 5. Approved visual direction: premium hybrid

### 5.1 Design personality

**Premium editorial + commerce clarity + product storytelling.**

The page should feel confident, warm, human and technologically credible. It should not look like:
- A generic AI-generated landing page.
- A row of identical rounded cards.
- A delivery app clone.
- A cartoon/mascot-led brand.
- A stock-photo collage.
- A dashboard screenshot stretched into a marketing site.

### 5.2 Colour system

Pure white is the main canvas, as explicitly requested. Red is the brand/action accent; near-black is for typography and high-contrast moments.

Proposed starting tokens (confirm against the official VAZP logo/brand guide before final implementation):

| Token | Value | Usage |
|---|---|---|
| Canvas | `#FFFFFF` | Main page background |
| Surface subtle | `#F7F7F7` | Secondary content surfaces |
| Ink | `#171717` | Main text |
| Muted | `#666666` | Supporting text |
| Border | `#E8E8E8` | Dividers and boundaries |
| Brand red | `#E5232E` | Primary actions and selected highlights |
| Deep red | `#B91C27` | Hover/pressed action state |
| Success | `#16845B` | Only verified positive state, if needed |

Avoid large gradients, decorative glassmorphism and overuse of red section backgrounds.

### 5.3 Typography

- Use one display family and one highly readable text family, or a single well-chosen family with a clear weight scale.
- Large editorial headline with deliberate line breaks.
- Body copy should be comfortably readable, with a generous line-height.
- Use sentence case for navigation and explanatory copy.
- Use uppercase only for small section eyebrows or metadata.
- Avoid tiny captions and long all-caps labels.

### 5.4 Layout language

- Use a consistent content max-width and grid.
- Use asymmetry intentionally: image/text split, editorial feature blocks, large visual moments.
- Alternate layouts where the story benefits, not simply to create variety.
- Avoid identical cards repeated across every section.
- Use borders and subtle shadows sparingly.
- Give each section one dominant message and one supporting visual.

### 5.5 Photography and imagery

Preferred asset hierarchy:
1. Approved VAZP product screenshots / real product images.
2. Commissioned or carefully selected local-commerce photography.
3. Custom editorial diagrams for system relationships and workflows.
4. Neutral placeholders only in early prototypes, clearly marked as placeholders.

Photography should feel authentic to Indian neighbourhood commerce and Kerala where appropriate. Avoid generic Western supermarket imagery, unrelated lifestyle stock, mismatched colour grading and overly posed subjects.

No new cartoon mascot direction is approved for this redesign. The selected hybrid direction prioritizes real product context and editorial visuals.

---

## 6. Homepage information architecture

The recommended homepage order is:

1. **Header**
   - VAZP wordmark.
   - Product / How it works / For shops / Partners / Wholesale.
   - One primary CTA.
   - Mobile menu with clear focus and close behaviour.

2. **Hero**
   - Clear positioning statement: local shops and neighbourhood commerce, connected.
   - One concise explanatory sentence.
   - Primary CTA and secondary “See how it works” action.
   - One strong product or local-commerce visual.
   - Do not lead with a generic Kerala landscape image.

3. **Trust / problem framing**
   - Explain the gap between nearby local shops and online discoverability.
   - Avoid unsupported market statistics.
   - Use a simple editorial visual or short statement.

4. **How VAZP works**
   - Customer discovery and ordering flow.
   - Retailer preparation and fulfilment.
   - Delivery partner fulfilment.
   - A distinct wholesale replenishment path.

5. **Four audience experiences**
   - Customers.
   - Retailers.
   - Delivery partners.
   - Wholesalers.
   - Each gets a concise value proposition and role-specific next action.

6. **Product capabilities**
   - Customer experience.
   - Retailer tools.
   - Delivery partner workflow.
   - Wholesale tools.
   - Show approved screens if available; otherwise use explicitly conceptual visualizations.

7. **Wholesale network**
   - Explain retailer-to-wholesaler relationship.
   - Show discovery → quotation → procurement → replenishment.
   - Keep this separate from customer order fulfilment.

8. **Kerala coverage**
   - Accurate state and district geography.
   - Highlight only confirmed launch/service areas.
   - Show a clear coverage legend and “last updated” date only if there is a maintained source.
   - If no service areas are verified, show the accurate state outline and clearly state that coverage details are being confirmed. Do not colour all districts as active.

9. **FAQ**
   - Group by customer, retailer, delivery partner and wholesaler where appropriate.
   - Publish only product-approved answers.

10. **Final conversion**
    - Clear role-aware CTA.
    - Explain what happens after clicking/submitting.
    - Do not show a fake waitlist success state.

11. **Footer**
    - Brand statement.
    - Verified navigation.
    - Contact, legal and social links only after confirmation.

---

## 7. Hero design specification

### Objective
A first-time visitor should understand within five seconds:
- VAZP is about local commerce.
- It connects local shops and customers, with delivery and wholesale participants.
- There is a relevant next step.

### Composition
- Desktop: editorial two-column or asymmetric split layout.
- Left/content area: headline, short explanation, primary CTA, secondary explainer.
- Right/visual area: authentic local-commerce scene or approved product montage with subtle interface context.
- Mobile: headline and CTA first, visual follows; no clipped image or oversized fixed-height panel.

### Content direction
Working headline territory: “Your neighbourhood, connected.” or “Local commerce, connected.”

The final headline must be chosen after content review and checked against the official brand positioning. Do not use several competing slogans in the same hero.

### CTA
Use one primary action. Its label and destination depend on confirmed signup/onboarding status. Secondary CTA can scroll to the “How it works” explanation.

---

## 8. Kerala coverage map specification

### 8.1 Purpose

The map is a real coverage communication device, not a decorative illustration. It should show where VAZP is actually available or launching, and must never imply more coverage than the product supports.

### 8.2 Geographic source strategy

Preferred source hierarchy:
1. Kerala State Spatial Data Infrastructure / official state GIS resources.
2. NIC / Bharat Maps administrative boundary data.
3. A vetted district-boundary dataset with documented source and licence, if official downloadable data is not practical.

Useful source references:
- Kerala State GIS portal: https://stategisportal.nic.in/stategisportal/Home/State/32
- Kerala State Spatial Data Infrastructure: https://eitd.kerala.gov.in/en/kerala-state-spatial-data-infrastructure/
- Bharat Maps administrative boundary service: https://mapservice.gov.in/gismapservice/rest/services/BharatMapService/Admin_Boundary_District/MapServer
- National Water Data Portal / Survey of India district boundary dataset: https://nwdp.nwic.gov.in/dataset/district-boundary

The selected dataset must be checked for:
- District boundary accuracy and currency.
- District naming and count.
- Coordinate reference system.
- Reuse and redistribution licence.
- Required attribution.
- Geometry simplification quality at website scale.

### 8.3 Visual treatment

- Use a locally stored SVG derived from the selected geographic source.
- Preserve the recognizable Kerala silhouette and district boundaries.
- Use white as the surrounding canvas, thin neutral district dividers, and a restrained red highlight for confirmed active areas.
- Use a legend that explains active, upcoming and not-yet-confirmed states only if VAZP supplies those statuses.
- Do not place arbitrary pins.
- Do not use generic map-pin emojis.
- If labels are required, use a clear adjacent list or responsive callouts; avoid tiny text on the map.
- On mobile, simplify district labels and provide a readable list of active areas below the map.
- Provide a text equivalent for screen readers.

### 8.4 Data contract

Map rendering must be data-driven. Suggested structure:

```js
const coverageAreas = [
  {
    districtId: "approved-district-id",
    districtName: "Approved district name",
    status: "active", // active | upcoming | unavailable | unconfirmed
    source: "VAZP-approved coverage record",
    verifiedAt: "YYYY-MM-DD"
  }
];
```

This is a schema example only. No real district is approved or marked active by this document.

**Current state:** no verified list of active districts / cities / neighbourhoods has been supplied in the repository review. Until VAZP confirms the coverage list, the map must not highlight active areas or show location pins.

---

## 9. Interaction and motion specification

Motion should support comprehension, not decorate every element.

Approved interaction patterns:
- Header changes subtly on scroll if useful.
- Buttons have clear hover, focus, pressed and disabled states.
- Content reveals can be subtle and one-time.
- Process diagrams can animate in sequence.
- Interactive FAQ uses keyboard-accessible disclosure controls.
- Map areas may have hover/focus detail only when the district data is real and labels are accessible.

### Order journey demo
The “Ordered → Packed → Delivered” sequence may remain as an illustrative product explainer:
- Clearly label it “Illustrative order journey”.
- Remove invented exact timestamps.
- Use three named stages and a restrained progress indicator.
- Do not make the primary CTA cycle through fake states.
- Do not imply a live order or real-time tracking.
- Respect `prefers-reduced-motion`; reduced-motion users see a static, complete sequence.

---

## 10. Responsive design specification

### Desktop (>= 1024px)
- Full navigation.
- Wide editorial hero.
- Two-column and asymmetrical feature sections.
- Four audience experiences can be shown in a balanced grid or staggered editorial layout.
- Kerala map can sit beside the coverage explanation.

### Tablet (768px–1023px)
- Condensed navigation or accessible menu.
- Hero can become a balanced stacked composition.
- Audience sections become two columns.
- Map and coverage explanation stack if labels become cramped.

### Mobile (< 768px)
- Single-column reading flow.
- Compact header and full keyboard-operable mobile menu.
- Hero message and CTA before large imagery.
- Avoid horizontal overflow.
- Do not force desktop card widths into a two-column grid on narrow devices.
- Use adequate touch targets (minimum 44×44 CSS px as a practical target).
- Map uses simplified boundaries and a district list/legend.
- Keep primary CTA visible at natural reading points, without intrusive overlays.
- Motion is reduced when requested by the operating system.

---

## 11. Accessibility, performance and quality requirements

Target WCAG 2.2 AA:
- Semantic landmarks and heading order.
- Keyboard navigation for every interactive element.
- Visible focus styles.
- Accessible names for icon-only controls.
- Contrast compliant text and interface controls.
- No information conveyed by colour alone.
- Reduced-motion support.
- Accessible map legend and text equivalent.
- Touch-friendly mobile controls.

Performance:
- Prefer optimized local assets or responsive image URLs with explicit dimensions.
- Lazy-load below-the-fold imagery.
- Do not lazy-load the primary hero image if it is the LCP element.
- Avoid unnecessary third-party scripts.
- Use font loading deliberately; limit font families and weights.
- Avoid large map SDKs for a static state/district coverage illustration.
- Aim for Core Web Vitals: LCP <= 2.5s, INP <= 200ms, CLS <= 0.1.

Quality checks:
- Desktop, tablet and mobile viewport testing.
- Keyboard-only navigation.
- Reduced-motion test.
- Image loading and broken-link check.
- Browser smoke tests in Chrome, Safari and Firefox.
- Validate page title, description, canonical URL and social metadata.
- Check that every factual statement and coverage status has an approved source.

References:
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- Core Web Vitals: https://web.dev/articles/vitals
- Lucide icons: https://lucide.dev/

---

## 12. Implementation architecture proposal (for the later build phase)

Keep the current React + Vite + JavaScript stack unless the product owner requests a framework change. The redesign does not require a framework migration.

Suggested structure:

```text
src/
  components/
    Header.jsx
    Footer.jsx
    Button.jsx
    SectionHeading.jsx
    AudiencePathway.jsx
    ProcessFlow.jsx
    CoverageMap.jsx
    FAQ.jsx
  sections/
    HeroSection.jsx
    ProblemSection.jsx
    HowItWorksSection.jsx
    EcosystemSection.jsx
    ProductCapabilitiesSection.jsx
    WholesaleSection.jsx
    CoverageSection.jsx
    CTASection.jsx
  data/
    navigation.js
    audiences.js
    faqs.js
    coverage.js
  styles/
    tokens.css
    global.css
    components.css
    sections.css
  assets/
    maps/
    photography/
    product/
```

This is a proposed structure, not a claim that these files currently exist.

Implementation rules:
- Keep content separate from layout where repeated data is used.
- Establish canonical design tokens; do not append successive override blocks.
- Use Lucide SVG icons consistently.
- Use CSS for simple transitions and `motion/react` only for meaningful sequences/reveals.
- Keep map geometry local and map statuses data-driven.
- Do not add a backend or fake form success state until a real CTA destination is approved.

---

## 13. Decisions required before implementation

These are the only product inputs that block an honest, production-ready implementation:

| Decision | Current state | Required input |
|---|---|---|
| Kerala service coverage | Unknown / not verified | Districts, cities or neighbourhoods actually active or launching |
| Waitlist / onboarding | Prior site study recorded signups as paused; current status must be rechecked | Is signup open? What should each CTA do? |
| Product feature status | Feature list exists, release status unclear | Mark each feature live, pilot or planned |
| Product visuals | No approved screenshots found in current repository | Supply app screenshots or approve conceptual mockups |
| Brand identity | Red/black/white and wordmark in current site | Official logo/brand guide and exact red if available |
| Contact and social links | Current footer contains generic placeholders | Verified URLs and contact address |
| FAQ | Existing questions, answers need validation | Approved answers and support/contact process |

If an input is not available, the design can still be built with a truthful “details to be announced” state, but it must not fabricate the missing information.

---

## 14. Delivery plan and acceptance gates

### Gate 1 — Discovery (this document)
- Reference-platform research completed.
- Current repository audited.
- Hybrid design direction specified.
- Coverage-map requirements documented.
- No application code changed during discovery.

### Gate 2 — Content and data approval
- Coverage list supplied or explicitly left unhighlighted.
- CTA destination confirmed.
- Live / pilot / planned features classified.
- Product screenshots and brand assets approved.
- Contact and FAQ details verified.

### Gate 3 — Design review
- Desktop and mobile layout concepts reviewed.
- Hero, ecosystem and coverage map approved.
- Typography, colour and imagery direction approved.
- No repeated card-grid template across the page.

### Gate 4 — Implementation
- Reusable React components.
- Clean design tokens and CSS structure.
- Responsive layouts and purposeful interactions.
- Accurate map and truthful CTA behaviours.

### Gate 5 — QA and release
- Build succeeds.
- Responsive and accessibility checks pass.
- No broken placeholder links or unsupported claims.
- Deployment is confirmed READY before describing it as live.

---

## 15. Final design principles

1. Explain the product before decorating the page.
2. Make the first screen understandable in five seconds.
3. Design around user intent, not around a list of features.
4. Use photography and diagrams only when they communicate something specific.
5. Treat Kerala coverage as verified data, not artwork.
6. Separate consumer delivery from retailer wholesale procurement.
7. Make the next action clear and truthful.
8. Prefer purposeful interaction over decorative animation.
9. Design mobile as a first-class experience.
10. Do not begin coding until the content and data decisions are sufficiently clear.
