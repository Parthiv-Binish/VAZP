# Vazp Website — Product & UX Study

**Status:** Approved direction for the first public-facing website  
**Source product:** https://vazp.in/  
**Repository:** https://github.com/Parthiv-Binish/VAZP  
**Prepared:** 2026-12-09

## 1. Executive summary

Vazp should be presented as a **local-commerce ecosystem**, not merely a shop directory or a generic marketplace. The product connects four participants: customers discovering and ordering from nearby shops; local shops managing products, inventory, billing and orders; delivery partners fulfilling local deliveries; and wholesalers supplying local retailers.

The website should explain this ecosystem quickly, establish trust, and convert visitors into the appropriate next action (currently, waitlist / early-access interest). It is a marketing and product-explanation website; it must not imply that a fully operational checkout or live delivery network exists unless those capabilities are confirmed.

## 2. Product facts and source-content inventory

Primary source reviewed: https://vazp.in/

### Current product positioning
- Hero: “Your Nearby Shops, Now Just One Tap Away.”
- Vazp connects customers with trusted local shops.
- Customers discover products, place orders, get delivery and support neighbourhood businesses.
- The problem statement is visibility: products may already be available nearby, but local shops are difficult to discover online.
- Vazp brings shops online and connects customers, vendors, delivery partners and wholesalers.

### Product areas
**Customer experience**
- Discover nearby shops
- Browse products
- Order locally
- Track deliveries

**Vendor experience**
- Inventory management
- Billing and invoicing
- Order management
- Sales tracking
- Analytics dashboard
- Wholesale procurement
- Credit access

**Delivery partner experience**
- Flexible work
- Delivery requests
- Earnings tracking
- Local routes

**Wholesale network**
- Discover wholesalers
- Request and compare quotations
- Purchase inventory directly through the platform

### Existing site content sections
- Hero and waitlist CTA
- Local commerce problem
- What is Vazp / ecosystem explanation
- How it works
- Three applications
- Wholesale network
- FAQ
- Waitlist CTA and footer

### Claims requiring validation before publication
The source page displays:
- 60M+ local shops across India
- 65% estimated shops without meaningful digital presence
- 400+ cities underserved by organized local commerce

These are source-site claims, not independently verified figures. Keep them out of prominent proof points until Vazp confirms their definitions, sources, date and geographic scope. If retained, cite the supporting research in the website's own content or footnote.

The FAQ question list is visible, but the answers were not available in the extracted page text. Do not invent answers. Obtain approved FAQ responses from the product team before publishing them.

The site currently displays a maintenance notice that sign-ups are paused. Confirm whether the waitlist form is accepting submissions before enabling a live form. Until then, use an approved alternative CTA or a clearly labelled non-functional design prototype.

## 3. Audience and conversion strategy

| Audience | Core question | Website message | Desired action |
|---|---|---|---|
| Customer | Can I find what I need nearby? | Discover and order from local shops | Join customer waitlist |
| Shop owner | Will this help my business run and grow? | Digital tools, more visibility and procurement support | Join shop-owner waitlist |
| Delivery partner | Can I earn through local deliveries? | Local delivery opportunities and earnings visibility | Register interest |
| Wholesaler | Can I reach more retailers? | Connect with local retailers and supply demand | Contact / register interest |

Do not make every audience decode one generic CTA. Use a clear primary action in the hero, then role-specific pathways lower on the page. Keep the shop-owner pathway especially visible because the marketplace depends on local supply.

## 4. Recommended homepage information architecture

The following order moves from immediate understanding to proof, explanation and conversion.

1. **Header** — Vazp wordmark; Product / How it works / For customers / For shops / Delivery partners / Wholesale; language selector only for languages actually supported; primary “Join waitlist” CTA.
2. **Hero** — “Your Nearby Shops, Now Just One Tap Away.” Short explanation of trusted local discovery and ordering. Primary waitlist CTA; secondary “See how it works”. Kerala map illustration with a small number of clearly labelled location pins. Avoid implying live coverage or live shop data if the map is illustrative.
3. **Trust / problem framing** — “Local shops are nearby. Finding them online shouldn't be difficult.” Explain the visibility gap. Use market statistics only after verification.
4. **How Vazp works** — Shop lists products; customer discovers a nearby shop; customer places an order; delivery partner fulfils the order; shop can replenish stock through the wholesale network. Keep wholesale supply visually distinct from customer fulfilment.
5. **Ecosystem overview** — Four role cards: Customers, Local shops, Delivery partners, Wholesalers. Each card explains one value proposition and links to a deeper section.
6. **Product capabilities** — Customer app features; vendor app tools; delivery partner app features. Use interface previews only when real or approved screens are available; otherwise use labelled conceptual diagrams.
7. **Wholesale network** — Explain retailer-to-wholesaler discovery, quotation comparison and procurement. Distinguish this B2B supply flow from the customer order flow.
8. **Kerala launch / coverage** — Kerala outline map as a brand illustration. Use accessible, non-emoji SVG pin markers. Label only launch locations confirmed by Vazp. If no confirmed list exists, show the state outline with a “Launching in Kerala” label and no fabricated city pins. Do not imply live availability, density, routing or service coverage.
9. **FAQ** — Use existing questions, grouped by customer, shop owner, delivery and wholesale. Publish answers only after product/legal approval. Accessible accordion with keyboard operation and visible focus.
10. **Final conversion section** — Repeat role-specific waitlist / early-access pathway. Be explicit about what happens after submission and whether sign-ups are currently open.
11. **Footer** — Brand summary; navigation; privacy policy and terms; contact / social links only when verified.

## 5. Visual design direction

### Brand palette
The requested palette is red, black and white. Use red as the action/accent colour, black for typography and high-contrast surfaces, and white / warm off-white for the main canvas.

Suggested starting tokens (adjust to approved brand assets):
- Primary red: #D71920
- Deep red: #A90F17
- Near-black: #111111
- Secondary text: #5F6368
- White: #FFFFFF
- Soft surface: #F7F7F7
- Border: #E7E7E7

Use red deliberately: primary CTA, active navigation, map pins, key highlights. Avoid turning every section red; preserve whitespace and legibility.

### Typography
- Use a modern, highly legible sans-serif.
- Strong, compact hero headline; comfortable body line-height.
- Establish consistent type scales for desktop and mobile.
- Avoid all-caps paragraphs and excessively small captions.

### Components
- Buttons: solid red primary, black/white secondary depending on surface.
- Cards: subtle border, restrained shadow, consistent corner radius.
- Icons: one consistent SVG icon family (e.g. Lucide SVG icons), never emoji for interface or map markers.
- Use real product screenshots only when supplied and approved; avoid fabricated UI that could be mistaken for a released product.

## 6. Kerala map and location-marker specification

- Render the Kerala state boundary as an SVG path or a locally stored, licensed GeoJSON-derived vector.
- Keep the map decorative / explanatory unless real coverage data is connected.
- Location markers must be SVG icons (pin outline or filled pin), not emoji.
- Markers need accessible names, visible labels or an adjacent legend.
- Do not add city pins until the launch cities / neighbourhoods are confirmed.
- On mobile, simplify labels and preserve the state's recognisable silhouette.
- Add a text equivalent such as “Launching in Kerala” for screen readers.
- If map data is sourced externally, record its source, licence and attribution in the repository.

## 7. Order-status animation specification

The requested “Order → Packed → Delivered” animated button should be implemented as a **small illustrative status animation**, not as a real order control.

Recommended behaviour:
- Three clear states: Order, Packed, Delivered.
- Animate the active step / progress indicator with a restrained red fill or travelling dot.
- Loop slowly (roughly 5–7 seconds) only when motion is allowed.
- Pause on hover / focus if the animation draws attention.
- Respect prefers-reduced-motion: show a static three-step progress state.
- Provide an accessible text label and do not rely on colour or animation alone.
- Do not make the CTA itself cycle through false order states; keep the actual waitlist button's action stable. The animated sequence should be a nearby demo component.

## 8. Interaction and accessibility standards

Target WCAG 2.2 AA:
- Semantic landmarks and heading hierarchy.
- Keyboard-operable navigation, buttons, forms and FAQ accordion.
- Visible focus indicators.
- Sufficient text and UI contrast.
- Labels and helpful error messages for all form fields.
- Accessible names for SVG icon buttons and map markers.
- Reduced-motion support.
- Responsive reflow without horizontal scrolling at narrow widths.
- Touch targets sized comfortably for mobile use.
- Do not communicate status through colour alone.

## 9. Responsive behaviour

**Desktop**
- Wide hero split: concise copy and CTA on one side, Kerala illustration on the other.
- Ecosystem cards in a balanced grid.
- Wholesale section visually distinct.

**Tablet**
- Two-column cards where space permits.
- Hero map illustration may move below copy.

**Mobile**
- Single-column reading flow.
- Compact navigation with accessible menu.
- Hero headline and CTA before decorative map.
- Horizontal scrolling only for intentional carousels, with keyboard/touch support.
- Map should remain legible without tiny labels.
- Keep waitlist action visible and easy to reach.

## 10. Technical implementation recommendations

The exact stack should follow the repository's existing setup once code is added. For a greenfield marketing site:
- Prefer a modern React framework with TypeScript (Next.js or an existing Vercel-supported framework).
- Use reusable components and centralised design tokens.
- Keep homepage content data-driven where repeated cards / FAQs are involved.
- Use inline or local SVG for the Kerala map and icons.
- Use CSS transitions / a small motion library only where it adds meaning.
- Avoid heavy map SDKs for a static state outline.
- Optimise images, font loading and responsive assets.
- Add metadata, Open Graph image, canonical URL and descriptive page title.
- Add analytics only with the appropriate consent / privacy approach.
- Forms must connect to an approved backend or waitlist provider; never ship a fake success state.

## 11. Performance and quality gates

Aim for good Core Web Vitals and a fast first render:
- LCP: 2.5 seconds or less
- INP: 200 milliseconds or less
- CLS: 0.1 or less

Before launch:
- Test current Chrome, Safari and Firefox.
- Test common mobile widths and a real mobile device.
- Run keyboard-only and screen-reader smoke tests.
- Check colour contrast and reduced-motion behaviour.
- Validate all links, forms and legal pages.
- Verify every factual claim and launch location.
- Ensure no placeholder links, fake statistics or unapproved FAQ answers remain.

## 12. Delivery phases

### Phase 0 — Discovery and content approval
- Confirm brand logo / wordmark and exact brand red.
- Confirm launch locations in Kerala.
- Confirm waitlist status and form destination.
- Verify market statistics.
- Obtain FAQ answers and approved legal/contact links.
- Confirm which product features are live, in pilot or planned.

### Phase 1 — Homepage foundation
- Set up project and design tokens.
- Build responsive header, hero and CTA.
- Add Kerala SVG illustration and labelled pins only for confirmed locations.
- Add order-status animation with reduced-motion fallback.

### Phase 2 — Product story
- Build how-it-works, four ecosystem roles, app capability sections and wholesale flow.
- Add approved product imagery / screenshots.

### Phase 3 — Conversion and launch readiness
- Add FAQ and waitlist integration.
- Add SEO metadata, accessibility and performance checks.
- QA across devices and browsers.

## 13. Decisions and open questions

| Item | Current direction | Needs confirmation |
|---|---|---|
| Brand palette | Red / black / white | Exact brand red and logo files |
| Market | Kerala launch emphasis | Confirm districts / cities |
| Map | SVG state outline | Approved pin locations |
| CTA | Waitlist / early access | Is signup currently open? |
| Animation | Order → Packed → Delivered | Use as decorative process demo |
| Product scope | Explain four-sided ecosystem | Which capabilities are live vs planned |
| FAQ | Reuse existing questions | Approved answers |
| Market statistics | Treat as unverified | Sources and definitions |

## 14. Reference links

- Vazp current website: https://vazp.in/
- Vazp GitHub repository: https://github.com/Parthiv-Binish/VAZP
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- Core Web Vitals: https://web.dev/articles/vitals
- Lucide icons: https://lucide.dev/

---

**Working principle:** Preserve Vazp's actual product story, make the value clear in the first screen, and never present illustrative map pins, market figures, order states or product capabilities as live facts.
