import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Menu, X, ShoppingBag,
  Store, Bike, Boxes, MapPin, PackageCheck, Route, ChevronDown
} from "lucide-react";

const people = [
  { id: "01", label: "CUSTOMERS", title: "The people nearby.", body: "Discover neighbourhood stores and make everyday shopping feel closer.", Icon: ShoppingBag },
  { id: "02", label: "RETAILERS", title: "The shops that make a place.", body: "Bring products, orders and day-to-day store operations into one connected experience.", Icon: Store },
  { id: "03", label: "DELIVERY PARTNERS", title: "The people who move it.", body: "Connect local orders with delivery partners who know the neighbourhood.", Icon: Bike },
  { id: "04", label: "WHOLESALERS", title: "The network behind the shelf.", body: "Build stronger connections between suppliers and the retailers they serve.", Icon: Boxes }
];

const steps = [
  { label: "DISCOVER", title: "Find a shop close by.", body: "Explore neighbourhood stores and the products they offer." },
  { label: "ORDER", title: "Choose what you need.", body: "Place an order with a participating local retailer." },
  { label: "PREPARE", title: "The shop gets it ready.", body: "The retailer prepares your order for collection or delivery." },
  { label: "DELIVER", title: "Bring it closer to home.", body: "A delivery partner completes the local journey, where available." }
];

const faqs = [
  ["What is VAZP?", "VAZP is a local commerce platform designed to connect customers, neighbourhood retailers, delivery partners and wholesalers."],
  ["Who is VAZP for?", "VAZP is being developed for people who shop locally and the businesses and partners that help local commerce work."],
  ["Can every shop join today?", "Availability and onboarding depend on VAZP's launch plans. Please use the official VAZP website for current updates."],
  ["Where is VAZP available?", "Please check VAZP's official channels for confirmed launch locations and service availability."]
];

function Reveal({ children, delay = 0, className = "" }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .14 }} transition={{ duration: .65, delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>;
}

function KeralaIllustration() {
  return <svg className="kerala-map" viewBox="0 0 300 520" role="img" aria-label="Illustrative Kerala map with selected city markers">
    <defs><pattern id="keralaGrid" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="#d92e36" opacity=".38"/></pattern></defs>
    <path d="M108 12 142 26 151 58 173 84 166 115 187 145 177 176 198 207 185 239 198 270 180 301 182 329 161 359 160 390 139 418 130 448 108 483 91 505 76 487 82 458 68 429 78 398 65 368 79 337 70 306 87 277 78 246 96 217 86 187 103 158 95 129 112 100 101 70 112 42Z" fill="url(#keralaGrid)" stroke="currentColor" strokeWidth="2"/>
    <path d="M124 58C131 112 122 153 143 195S139 277 157 317 132 405 105 475" fill="none" stroke="#d92e36" strokeWidth="1.5" strokeDasharray="3 7"/>
    {[[128,132,"KOZHIKODE"],[151,236,"THRISSUR"],[154,294,"KOCHI"],[108,465,"THIRUVANANTHAPURAM"]].map(([x,y,name])=><g key={name}><circle cx={x} cy={y} r="10" fill="#d92e36" opacity=".12"/><circle cx={x} cy={y} r="3.5" fill="#d92e36"/><text x={x+16} y={y+3} fontSize="8" letterSpacing=".8" fill="currentColor">{name}</text></g>)}
  </svg>;
}

function OrderJourney() {
  const [active, setActive] = useState(0);
  return <div className="journey-interaction">
    <div className="journey-tabs" role="tablist" aria-label="Order journey steps">
      {steps.map((step, i) => <button key={step.label} role="tab" aria-selected={active === i} className={active === i ? "journey-tab active" : "journey-tab"} onClick={() => setActive(i)}><span>0{i + 1}</span>{step.label}</button>)}
    </div>
    <div className="journey-detail" role="tabpanel">
      <div className="journey-detail-mark">0{active + 1}</div>
      <div><h3>{steps[active].title}</h3><p>{steps[active].body}</p></div>
      <ArrowUpRight className="journey-detail-arrow"/>
    </div>
  </div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const nav = [["THE NETWORK", "#network"], ["HOW IT WORKS", "#journey"], ["OUR ROOTS", "#kerala"], ["ABOUT", "#about"]];
  return <main className="vazp-site">
    <div className="announcement"><span>LOCAL COMMERCE, CONNECTED</span><span>BUILT AROUND THE NEIGHBOURHOOD <ArrowUpRight size={11}/></span></div>
    <header className="header">
      <a className="brand" href="#top" aria-label="VAZP home">vazp<span>.</span></a>
      <nav className={menuOpen ? "navigation is-open" : "navigation"}>{nav.map(([label, href]) => <a href={href} key={label} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>
      <a className="header-cta" href="https://vazp.in/" target="_blank" rel="noreferrer">VISIT VAZP <ArrowUpRight size={14}/></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <section className="hero" id="top">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-dot"/> A NEW WAY TO SHOP LOCAL <span className="eyebrow-rule"/></div>
        <h1>Your<br/>neighbourhood,<br/><em>within reach.</em></h1>
        <p className="hero-description">VAZP brings customers, local shops, delivery partners and wholesalers closer together — making everyday commerce more connected.</p>
        <div className="hero-actions"><a className="button-primary" href="#network">EXPLORE THE NETWORK <ArrowUpRight size={16}/></a><a className="text-link" href="#journey">HOW IT WORKS <ArrowDownRight size={15}/></a></div>
        <div className="hero-footnote"><span>01 / LOCAL COMMERCE, REIMAGINED</span><span>KERALA, INDIA</span></div>
      </div>
      <div className="hero-art">
        <div className="hero-image-wrap"><img src="https://images.unsplash.com/photo-1604719312566-8912e9c8a213?auto=format&fit=crop&w=1500&q=85" alt="A neighbourhood grocery store with shelves of everyday essentials"/></div>
        <div className="hero-image-label"><span>THE CORNER SHOP</span><span>EVERYDAY, MADE CLOSER.</span></div>
        <div className="hero-stamp"><span>GOOD<br/>THINGS<br/>ARE</span><strong>NEAR.</strong><i>✳</i></div>
        <div className="hero-vertical">PEOPLE · PLACES · POSSIBILITIES</div>
      </div>
    </section>

    <div className="brand-strip"><span>PEOPLE</span><i>✳</i><span>LOCAL SHOPS</span><i>✳</i><span>DELIVERY</span><i>✳</i><span>SUPPLY</span><i>✳</i><span>ONE CONNECTED NETWORK</span></div>

    <section className="intro-section" id="about">
      <div className="section-meta"><span>01 / THE IDEA</span><span>GOOD THINGS HAPPEN CLOSE TO HOME.</span></div>
      <div className="intro-grid">
        <p className="intro-aside">A MORE CONNECTED<br/>KIND OF LOCAL <span>↘</span></p>
        <div className="intro-main"><h2>Local is more<br/>than a place.<br/><em>It's a network.</em></h2><div className="intro-bottom"><p>The shop around the corner. The people who deliver. The suppliers who keep shelves stocked. VAZP is designed to bring these parts of everyday commerce into one connected ecosystem.</p><div className="intro-index">MADE FOR<br/>EVERYDAY<br/><b>✳</b></div></div></div>
      </div>
    </section>

    <section className="network-section" id="network">
      <div className="section-meta section-meta-light"><span>02 / THE NETWORK</span><span>FOUR PARTS. ONE LOCAL ECOSYSTEM.</span></div>
      <div className="network-heading"><h2>Commerce works<br/><em>better together.</em></h2><p>Every neighbourhood has its own rhythm. VAZP connects the people and businesses that keep it moving.</p></div>
      <div className="network-image"><img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1800&q=85" alt="Fresh produce at a neighbourhood market"/><div className="network-image-note"><span>ROOTED IN EVERYDAY LIFE</span><span>FIG. 02 — THE LOCAL MARKET</span></div></div>
      <div className="people-list">{people.map(({id,label,title,body,Icon},i)=><Reveal key={id} delay={i*.04}><article className="person-row"><span className="person-number">{id}</span><span className="person-icon"><Icon strokeWidth={1.5}/></span><div className="person-title"><small>{label}</small><h3>{title}</h3></div><p>{body}</p><ArrowUpRight className="person-arrow"/></article></Reveal>)}</div>
    </section>

    <section className="journey-section" id="journey">
      <div className="section-meta"><span>03 / THE EXPERIENCE</span><span>FROM DISCOVERY TO DOORSTEP</span></div>
      <div className="journey-grid">
        <div className="journey-copy"><p className="eyebrow">A SIMPLE LOCAL JOURNEY</p><h2>Closer at<br/>every <em>step.</em></h2><p className="journey-lede">A clear, connected experience — from finding a nearby shop to receiving what you need.</p><OrderJourney/></div>
        <div className="journey-photo"><img src="https://images.unsplash.com/photo-1543083477-4f785aeafaa9?auto=format&fit=crop&w=1200&q=85" alt="A paper bag of groceries ready to be taken home"/><div className="journey-photo-caption"><span>FROM THEIR SHELF</span><ArrowRight size={16}/><span>TO YOURS.</span></div></div>
      </div>
    </section>

    <section className="tools-section">
      <div className="section-meta"><span>04 / PURPOSE-BUILT TOOLS</span><span>DESIGNED AROUND REAL NEEDS</span></div>
      <div className="tools-heading"><h2>One network.<br/><em>Different needs.</em></h2><p>Each part of the ecosystem has a role to play. VAZP is being built with tools that support the way local commerce works.</p></div>
      <div className="tools-grid">
        <article className="tool-card"><div className="tool-top"><span>01 — CUSTOMER</span><ShoppingBag/></div><div className="tool-visual customer-visual"><img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80" alt="Fresh produce in a local store"/><span className="visual-tag">NEAR YOU <ArrowUpRight size={13}/></span></div><h3>Find your<br/>kind of local.</h3><p>Discover nearby stores and explore everyday essentials from the neighbourhood.</p></article>
        <article className="tool-card"><div className="tool-top"><span>02 — RETAILER</span><Store/></div><div className="tool-visual retailer-visual"><div className="retailer-sheet"><span>THE EVERYDAY STORE</span><strong>YOUR<br/>SHOP.</strong><div className="sheet-lines"><i/><i/><i/><i/></div><small>PRODUCTS · ORDERS · OPERATIONS</small></div><span className="retailer-mark">LOCAL<br/>BUSINESS<br/>MATTERS.</span></div><h3>Run your shop<br/>with confidence.</h3><p>Bring products, order management and store operations into one place.</p></article>
        <article className="tool-card"><div className="tool-top"><span>03 — DELIVERY</span><Bike/></div><div className="tool-visual delivery-visual"><div className="delivery-route"><span className="route-point point-one">A</span><span className="route-point point-two">B</span><i/></div><div className="delivery-caption">LOCAL<br/>ROUTES.<br/><em>REAL PEOPLE.</em></div></div><h3>Keep local<br/>life moving.</h3><p>Connect nearby orders with delivery partners and local routes.</p></article>
      </div>
    </section>

    <section className="supply-section">
      <div className="section-meta section-meta-light"><span>05 / THE SUPPLY NETWORK</span><span>BEHIND EVERY WELL-STOCKED SHOP</span></div>
      <div className="supply-grid"><div><p className="eyebrow">BEHIND THE SHELVES</p><h2>Stronger links.<br/><em>Stronger local.</em></h2><p className="supply-copy">Local retailers rely on a wider network of suppliers. VAZP aims to make those connections easier to build and manage, supporting the businesses behind everyday essentials.</p><a className="light-link" href="https://vazp.in/" target="_blank" rel="noreferrer">ABOUT THE VAZP NETWORK <ArrowUpRight size={15}/></a></div><div className="supply-flow"><div className="supply-node"><Boxes/><span>WHOLESALERS</span><small>SUPPLY & DISTRIBUTION</small></div><div className="flow-link"><i/><i/><i/></div><div className="supply-node"><Store/><span>LOCAL RETAILERS</span><small>NEIGHBOURHOOD STORES</small></div><div className="flow-link"><i/><i/><i/></div><div className="supply-node"><ShoppingBag/><span>CUSTOMERS</span><small>EVERYDAY SHOPPING</small></div></div></div>
    </section>

    <section className="kerala-section" id="kerala">
      <div className="section-meta"><span>06 / OUR ROOTS</span><span>LOCAL BY NATURE</span></div>
      <div className="kerala-grid"><div className="kerala-copy-block"><p className="eyebrow">A PLACE TO CALL HOME</p><h2>Rooted here.<br/><em>Connected<br/>everywhere.</em></h2><p>Inspired by the neighbourhoods, independent businesses and everyday relationships that make Kerala what it is.</p><span className="map-legend"><i/> ILLUSTRATIVE MAP · NOT LIVE SERVICE COVERAGE</span></div><div className="map-panel"><div className="map-panel-top"><span>KERALA / INDIA</span><span>10° 51' N — 76° 16' E</span></div><KeralaIllustration/><div className="map-panel-bottom"><MapPin size={13}/> A LOCAL-FIRST POINT OF VIEW</div></div></div>
    </section>

    <section className="faq-section">
      <div className="section-meta"><span>07 / GOOD TO KNOW</span><span>THE ESSENTIALS</span></div>
      <div className="faq-grid"><h2>A few<br/>things,<br/><em>clearly.</em></h2><div className="faq-list">{faqs.map(([q,a],i)=><div className="faq-item" key={q}><button aria-expanded={openFaq===i} onClick={()=>setOpenFaq(openFaq===i?-1:i)}><span>{q}</span><ChevronDown className={openFaq===i?"faq-chevron open": "faq-chevron"}/></button><AnimatePresence initial={false}>{openFaq===i&&<motion.div className="faq-answer" initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.24}}><p>{a}</p></motion.div>}</AnimatePresence></div>)}</div></div>
    </section>

    <section className="final-cta" id="connect"><div className="final-meta"><span>08 / STAY CONNECTED</span><span>YOUR NEIGHBOURHOOD. YOUR NETWORK.</span></div><h2>Make local<br/><em>matter.</em></h2><div className="final-bottom"><p>Be part of a more connected way to shop, serve and supply.</p><a href="https://vazp.in/" target="_blank" rel="noreferrer">DISCOVER VAZP <ArrowUpRight size={16}/></a></div><div className="cta-watermark">VAZP</div></section>
    <footer className="footer"><a className="brand" href="#top">vazp<span>.</span></a><span>LOCAL COMMERCE, CONNECTED.</span><span>© {new Date().getFullYear()} VAZP</span><a href="https://vazp.in/" target="_blank" rel="noreferrer">OFFICIAL WEBSITE <ArrowUpRight size={13}/></a></footer>
  </main>;
}