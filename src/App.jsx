import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Menu, X,
  ShoppingBasket, Store, Bike, Package, Plus, Minus, MoveUpRight
} from "lucide-react";

const roles = [
  { n: "01", title: "The neighbourhood", sub: "CUSTOMERS", copy: "Find the stores you already know. Discover the ones you haven't.", icon: ShoppingBasket },
  { n: "02", title: "The shop next door", sub: "RETAILERS", copy: "Bring your shelves online and keep your regulars close.", icon: Store },
  { n: "03", title: "The last mile", sub: "DELIVERY PARTNERS", copy: "Make local movement matter. Connect nearby orders with nearby people.", icon: Bike },
  { n: "04", title: "The supply line", sub: "WHOLESALERS", copy: "Help local stores restock, grow and stay connected to supply.", icon: Package }
];

const questions = [
  ["What is VAZP?", "VAZP is a local commerce network designed to connect customers, neighbourhood shops, delivery partners and wholesalers."],
  ["Can I order from nearby shops?", "VAZP is being built to help people discover nearby stores and place local orders. Availability depends on the launch area."],
  ["How can a shop join?", "Retailers can register their interest through VAZP's official channels as onboarding becomes available."],
  ["Where is VAZP available?", "Launch locations and availability should be confirmed through official VAZP announcements."]
];

function Reveal({ children, delay = 0, className = "" }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: .7, delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>;
}

function KeralaMark() {
  return <svg className="kerala-mark" viewBox="0 0 360 590" role="img" aria-label="Illustrative outline of Kerala with selected city markers">
    <defs><pattern id="mapDots" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#e52b32" opacity=".35"/></pattern></defs>
    <path d="M126 13 164 31 170 67 193 99 184 133 209 166 198 201 222 233 207 268 223 303 200 338 202 370 177 404 178 439 151 471 143 505 117 548 96 574 78 554 85 519 69 485 81 450 66 414 82 380 71 344 91 310 82 276 103 243 91 210 111 177 102 144 121 112 109 80 122 48Z" fill="url(#mapDots)" stroke="currentColor" strokeWidth="2.5"/>
    <path d="M139 68C148 130 137 171 159 218S155 308 174 355 146 450 115 520" fill="none" stroke="#e52b32" strokeWidth="1.5" strokeDasharray="4 8" opacity=".8"/>
    {[[147,139,"KOZHIKODE"],[171,256,"THRISSUR"],[174,323,"KOCHI"],[123,520,"TRIVANDRUM"]].map(([x,y,label])=><g key={label}><circle cx={x} cy={y} r="13" fill="#e52b32" opacity=".15"/><circle cx={x} cy={y} r="4.5" fill="#e52b32"/><text x={x+19} y={y+4} fontSize="10" fontWeight="700" letterSpacing="1.2" fill="currentColor">{label}</text></g>)}
  </svg>;
}

function OrderSequence() {
  const [active, setActive] = useState(0);
  const labels = ["ORDERED", "PACKED", "ON THE WAY", "DELIVERED"];
  return <div className="order-sequence">
    <div className="sequence-top"><span>THE LOCAL LOOP</span><span>0{active + 1} / 04</span></div>
    <div className="sequence-list">{labels.map((label, i) => <button key={label} className={active === i ? "sequence-step selected" : "sequence-step"} onClick={() => setActive(i)}><span className="sequence-number">0{i + 1}</span><span>{label}</span><span className="sequence-mark">{active === i ? "—" : "+"}</span></button>)}</div>
    <div className="sequence-caption"><span className="live-dot" /> A simple journey. Kept close to home.</div>
  </div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const nav = [["THE NETWORK", "#network"], ["THE JOURNEY", "#journey"], ["KERALA", "#kerala"], ["ABOUT VAZP", "#about"]];
  return <main className="site-shell">
    <div className="topline"><span>LOCAL COMMERCE, CONNECTED</span><span>BUILT AROUND YOUR NEIGHBOURHOOD <b>↗</b></span></div>
    <header className="site-nav">
      <a href="#top" className="wordmark" aria-label="VAZP home">vazp<span>.</span></a>
      <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>{nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>
      <a className="nav-action" href="#connect">LET'S TALK <ArrowUpRight size={15}/></a>
      <button className="nav-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <section className="hero-stage" id="top">
      <div className="hero-index"><span>01 / A NEW LOCAL</span><span>KERALA, INDIA</span></div>
      <div className="hero-heading-wrap">
        <p className="hero-kicker"><span className="red-slash">/</span> YOUR NEARBY SHOPS.<br/>NOW JUST ONE TAP AWAY.</p>
        <h1>LOCAL<br/><span>LOOKS</span><br/>GOOD<span className="hero-period">.</span></h1>
        <div className="hero-side-note"><span className="side-rule"></span><p>The best things are already around the corner. We're making them easier to find.</p><a href="#network" aria-label="Explore VAZP"><ArrowDownRight/></a></div>
      </div>
      <div className="hero-visual">
        <div className="hero-photo"><img src="https://images.unsplash.com/photo-1604719312566-8912e9c8a213?auto=format&fit=crop&w=1800&q=88" alt="A neighbourhood grocery store filled with everyday essentials"/></div>
        <div className="hero-sticker"><span>GOOD<br/>THINGS<br/>ARE</span><strong>NEAR.</strong><i>✳</i></div>
        <div className="hero-photo-caption"><span>THE CORNER SHOP, REIMAGINED.</span><span>FIG. 001 — EVERYDAY COMMERCE</span></div>
      </div>
      <div className="hero-bottomline"><span>DISCOVER <ArrowDown size={12}/></span><span>PEOPLE · PLACES · POSSIBILITIES</span><span>SCROLL TO EXPLORE ↓</span></div>
    </section>

    <section className="ticker" aria-label="VAZP local commerce"><div className="ticker-track"><span>SHOP LOCAL</span><b>✳</b><span>MOVE TOGETHER</span><b>✳</b><span>STAY CONNECTED</span><b>✳</b><span>SHOP LOCAL</span><b>✳</b><span>MOVE TOGETHER</span><b>✳</b></div></section>

    <section className="manifesto" id="about">
      <div className="section-rail"><span>02 / THE IDEA</span><span>SMALL DISTANCES. BIG POSSIBILITIES.</span></div>
      <div className="manifesto-layout">
        <p className="manifesto-label">A NOTE ON<br/>LOCAL LIFE <span>↘</span></p>
        <div><h2>YOUR CITY<br/>IS FULL OF<br/><em>GOOD STUFF.</em></h2><div className="manifesto-foot"><p>Independent shops. Familiar faces. Everyday essentials. The neighbourhood already has what you need. VAZP is here to connect the dots between people, stores and the supply behind them.</p><span className="manifesto-seal">MADE OF<br/>NEARBY<br/><b>✳</b></span></div></div>
      </div>
    </section>

    <section className="network-section" id="network">
      <div className="section-rail light-rail"><span>03 / ONE CONNECTED NETWORK</span><span>EVERYONE HAS A PLACE IN IT</span></div>
      <div className="network-intro"><h2>IT TAKES<br/><span>A NEIGHBOURHOOD.</span></h2><p>Not another marketplace. A connected local network that helps the whole neighbourhood move forward.</p></div>
      <div className="network-photo"><img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1800&q=88" alt="Fresh produce arranged at a local market"/><span className="photo-stamp">CLOSER<br/>IS BETTER<br/><b>✳</b></span><span className="photo-index">A GOOD PLACE TO START / 002</span></div>
      <div className="role-rows">{roles.map(({n,title,sub,copy,icon:Icon},i)=><Reveal key={n} delay={i*.04}><article className="role-row"><span className="role-no">{n}</span><span className="role-icon"><Icon strokeWidth={1.5}/></span><div className="role-title"><small>{sub}</small><h3>{title}</h3></div><p>{copy}</p><ArrowUpRight className="role-arrow"/></article></Reveal>)}</div>
    </section>

    <section className="journey-section" id="journey">
      <div className="section-rail"><span>04 / HOW IT MOVES</span><span>FROM A TAP TO A DOORSTEP</span></div>
      <div className="journey-layout">
        <div className="journey-copy"><p className="eyebrow">A LITTLE CLOSER, EVERY STEP.</p><h2>THE<br/>DISTANCE<br/>BETWEEN<br/><em>WANT</em><br/>AND <em>HAVE.</em></h2><p className="journey-desc">A simple local journey: discover a shop, place an order, let the store prepare it, and connect the delivery.</p><OrderSequence/></div>
        <div className="journey-image"><img src="https://images.unsplash.com/photo-1543083477-4f785aeafaa9?auto=format&fit=crop&w=1200&q=85" alt="A paper bag of fresh groceries ready for a local delivery"/><div className="journey-image-note"><span>FROM THEIR SHELF</span><ArrowDownRight/><span>TO YOURS.</span></div></div>
      </div>
    </section>

    <section className="apps-section">
      <div className="section-rail"><span>05 / PURPOSE-BUILT TOOLS</span><span>ONE NETWORK, DIFFERENT EVERYDAYS</span></div>
      <div className="apps-heading"><h2>MADE FOR<br/><em>YOUR PART</em><br/>IN THE STORY.</h2><p>Useful tools for the people who make local commerce happen. One connected experience, shaped around different needs.</p></div>
      <div className="app-panels">
        <article className="app-panel app-customer"><div className="app-panel-top"><span>01 — FOR CUSTOMERS</span><ShoppingBasket/></div><div className="app-panel-art"><div className="mini-shop-photo"><img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80" alt="Fresh groceries"/></div><span className="orbit-word">NEAR<br/>YOU ↗</span></div><h3>Find your<br/>kind of local.</h3><p>Explore nearby shops, browse everyday essentials and keep neighbourhood commerce within reach.</p></article>
        <article className="app-panel app-vendor"><div className="app-panel-top"><span>02 — FOR SHOP OWNERS</span><Store/></div><div className="vendor-art"><div className="vendor-paper"><small>STORE / DAILY VIEW</small><strong>₹ 8,450</strong><span>SALES TODAY <i>↗</i></span><div className="paper-bars"><i/><i/><i/><i/><i/><i/><i/></div><small>ORDERS · INVENTORY · CUSTOMERS</small></div><span className="vendor-circle">YOUR<br/>SHOP.<br/>YOUR<br/>WAY.</span></div><h3>Good things<br/>keep moving.</h3><p>Manage products, orders and store operations with tools designed for local retailers.</p></article>
        <article className="app-panel app-delivery"><div className="app-panel-top"><span>03 — FOR DELIVERY PARTNERS</span><Bike/></div><div className="delivery-art"><div className="route-line"><i/><i/><i/></div><span className="route-pin pin-a">A</span><span className="route-pin pin-b">B</span><span className="route-label">A SHORTER<br/>WAY AROUND.</span></div><h3>Make every<br/>route count.</h3><p>Connect with local fulfilment opportunities and make neighbourhood movement work.</p></article>
      </div>
    </section>

    <section className="supply-section">
      <div className="section-rail light-rail"><span>06 / BEHIND THE SHELVES</span><span>THE NETWORK GOES FURTHER</span></div>
      <div className="supply-layout"><div><p className="eyebrow">A STRONGER SUPPLY LINE.</p><h2>GOOD SHOPS<br/>NEED GOOD<br/><em>BACKUP.</em></h2><p className="supply-desc">Local stores don't work alone. VAZP is designed to bring retailers and wholesalers closer, helping connect the shelves people rely on with the supply that keeps them stocked.</p><a href="#connect" className="line-link">MEET THE NETWORK <ArrowUpRight/></a></div><div className="supply-diagram"><div className="supply-node node-one"><Package/><span>WHOLESALERS</span><small>THE SUPPLY</small></div><div className="supply-connector"><i/><i/><i/></div><div className="supply-node node-two"><Store/><span>LOCAL SHOPS</span><small>THE HEART</small></div><div className="supply-connector"><i/><i/><i/></div><div className="supply-node node-three"><ShoppingBasket/><span>NEIGHBOURHOODS</span><small>THE EVERYDAY</small></div><span className="diagram-caption">A MORE CONNECTED LOCAL ECONOMY</span></div></div>
    </section>

    <section className="kerala-section" id="kerala">
      <div className="section-rail"><span>07 / ROOTED IN KERALA</span><span>LOCAL BY NATURE</span></div>
      <div className="kerala-layout"><div><p className="eyebrow">A PLACE TO CALL HOME.</p><h2>ROOTED<br/>HERE.<br/><em>READY<br/>TO CONNECT.</em></h2><p className="kerala-copy">Built around the spirit of local commerce. Starting with the neighbourhoods, relationships and everyday rhythms that make Kerala feel like home.</p><small className="map-disclaimer"><i/> ILLUSTRATIVE MAP · NOT LIVE COVERAGE</small></div><div className="map-composition"><span className="map-coord coord-top">10° 51' N / 76° 16' E</span><KeralaMark/><span className="map-coord coord-bottom">GOD'S OWN COUNTRY — INDIA</span><span className="map-asterisk">✳</span></div></div>
    </section>

    <section className="faq-section">
      <div className="section-rail"><span>08 / GOOD TO KNOW</span><span>A FEW THINGS, CLEARLY</span></div>
      <div className="faq-layout"><h2>BEFORE<br/>WE <em>MEET.</em></h2><div className="faq-list">{questions.map(([q,a],i)=><div className="faq-item" key={q}><button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i}><span>{q}</span>{openFaq === i ? <Minus/> : <Plus/>}</button><AnimatePresence initial={false}>{openFaq === i && <motion.div className="faq-answer" initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.25}}><p>{a}</p></motion.div>}</AnimatePresence></div>)}</div></div>
    </section>

    <section className="connect-section" id="connect"><div className="connect-top"><span>09 / YOUR MOVE</span><span>THE NEIGHBOURHOOD IS WAITING</span></div><h2>KEEP<br/>IT <em>LOCAL.</em></h2><div className="connect-bottom"><p>Good things happen when local comes together.<br/>Let's make more of them happen.</p><a href="https://vazp.in/" target="_blank" rel="noreferrer">CONNECT WITH VAZP <MoveUpRight/></a><span className="connect-spark">✳</span></div><div className="connect-word">VAZP</div></section>
    <footer className="site-footer"><a className="wordmark" href="#top">vazp<span>.</span></a><span>YOUR NEIGHBOURHOOD. YOUR NETWORK.</span><span>© {new Date().getFullYear()} VAZP</span><a href="https://vazp.in/" target="_blank" rel="noreferrer">OFFICIAL WEBSITE <ArrowUpRight size={13}/></a></footer>
  </main>;
}