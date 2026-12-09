import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, ShoppingBag, Store, Bike, Package, Check, Play, MapPin, Menu, X, ChevronUp, Sparkles } from "lucide-react";

const roles = [
  { title: "Customers", copy: "Discover and order from nearby shops", Icon: ShoppingBag, image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=85" },
  { title: "Retailers", copy: "Grow your business with ease", Icon: Store, image: "https://images.unsplash.com/photo-1604719312566-8912e9c8a213?auto=format&fit=crop&w=700&q=85" },
  { title: "Delivery Partners", copy: "Deliver happiness across Kerala", Icon: Bike, image: "https://images.unsplash.com/photo-1616703833506-fd23c01c3e8f?auto=format&fit=crop&w=900&q=85" },
  { title: "Wholesalers", copy: "Reach more stores, grow bigger", Icon: Package, image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=85" }
];
const stages = [
  { label: "Ordered", time: "2:14 PM", Icon: ShoppingBag, title: "From click to doorstep", copy: "A seamless journey, with real-time updates." },
  { label: "Packed", time: "2:32 PM", Icon: Package, title: "Your local shop is on it", copy: "Your order is being prepared by a nearby retailer." },
  { label: "Delivered", time: "2:50 PM", Icon: Check, title: "Local, all the way home", copy: "A delivery partner brings your order closer." }
];
function Reveal({ children, delay = 0, className = "" }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .6, delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>;
}
function KeralaMap() {
  return <div className="kerala-map-art" aria-label="Decorative outline map of Kerala">
    <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Kerala_outline_map.png" alt="Outline map of Kerala" loading="lazy" decoding="async"/>
    <span className="map-pin pin-north"><MapPin size={17} fill="currentColor"/></span>
    <span className="map-pin pin-central"><MapPin size={17} fill="currentColor"/></span>
    <span className="map-pin pin-south"><MapPin size={17} fill="currentColor"/></span>
  </div>;
}
function App() {
  const [stage, setStage] = useState(0);
  const [menu, setMenu] = useState(false);
  const links = [["How it works","#how-it-works"],["For customers","#ecosystem"],["For shops","#ecosystem"],["Wholesale","#wholesale"]];
  return <main className="vazp">
    <header className="topbar" id="top">
      <a className="wordmark" href="#top">VAZP</a>
      <nav className={menu ? "main-nav open" : "main-nav"}>{links.map(([label,href])=><a href={href} key={label} onClick={()=>setMenu(false)}>{label}</a>)}</nav>
      <a className="nav-join" href="https://vazp.in/" target="_blank" rel="noreferrer">Join VAZP <ArrowRight size={15}/></a>
      <button className="mobile-menu" onClick={()=>setMenu(!menu)} aria-label="Toggle navigation" aria-expanded={menu}>{menu?<X/>:<Menu/>}</button>
    </header>

    <section className="hero" id="about">
      <div className="hero-copy">
        <span className="hero-kicker"><Sparkles size={14}/> LOCAL COMMERCE, REIMAGINED</span>
        <h1>Local<br/>Commerce.<br/><em>Powered<br/>by VAZP.</em></h1>
        <p>Discover the shops around you. Shop your neighbourhood. Keep local life moving.</p>
        <div className="hero-buttons"><a className="red-button" href="#ecosystem">Explore VAZP <ArrowRight size={16}/></a><a className="watch-link" href="#journey"><span><Play size={12}/></span> See how it works</a></div><div className="hero-proof"><span><i/> Customers</span><span><i/> Local shops</span><span><i/> Delivery</span></div>
      </div>
      <div className="hero-visual">
        <img src="https://images.unsplash.com/photo-1604719312566-8912e9c8a213?auto=format&fit=crop&w=1600&q=90" alt="A well-stocked neighbourhood grocery store" fetchPriority="high"/>
        <div className="hero-note">Good things<br/>happen locally.</div><div className="hero-stamp">NEARBY<br/>IS THE NEW<br/>EVERYWHERE</div>
      </div>
    </section>

    <section className="ecosystem" id="ecosystem">
      <div className="ecosystem-intro"><span className="eyebrow red">THE VAZP ECOSYSTEM</span><h2>A connected<br/>commerce network<br/>for Kerala</h2><p>Bringing together customers, local shops, delivery partners and wholesalers — on one powerful platform.</p><a className="under-link" href="#journey">Know more <ArrowRight size={14}/></a></div>
      <div className="role-flow">{roles.map(({title,copy,Icon,image},i)=><React.Fragment key={title}><Reveal delay={i*.08}><article className="role-card"><div className="role-image"><img src={image} alt="" loading="lazy" decoding="async"/></div><span className="role-icon"><Icon size={19}/></span><h3>{title}</h3><p>{copy}</p></article></Reveal>{i!==roles.length-1&&<ArrowRight className="flow-arrow"/>}</React.Fragment>)}</div>
    </section>


    <section className="story-section" id="how-it-works">
      <div className="story-heading"><span className="eyebrow red">WHY LOCAL MATTERS</span><h2>Your next great find<br/><em>could be next door.</em></h2></div>
      <div className="story-body"><p>Every neighbourhood has shops worth discovering. The challenge is finding what they offer without visiting each one. VAZP is being built to bring nearby stores and the people they serve closer together.</p><p>One connected network can make local discovery simpler for customers, give independent retailers useful digital tools, and create more ways for delivery partners and wholesalers to participate.</p></div>
    </section>

    <section className="audience-section" aria-labelledby="audience-title">
      <div className="audience-heading"><span className="eyebrow red">ONE NETWORK. FOUR EXPERIENCES.</span><h2 id="audience-title">Built around the people<br/>who keep local life moving.</h2></div>
      <div className="audience-grid">
        <article><span>01 / CUSTOMERS</span><h3>Find your neighbourhood favourites.</h3><p>Explore nearby shops, browse the products they offer, place local orders and follow the delivery journey — all from one place.</p><b>Discover nearby shops <ArrowUpRight size={15}/></b></article>
        <article><span>02 / RETAILERS</span><h3>Bring your shop into the digital world.</h3><p>Manage products and inventory, organise orders, create bills and invoices, and keep an eye on sales with tools designed for everyday retail.</p><b>Run your shop with clarity <ArrowUpRight size={15}/></b></article>
        <article><span>03 / DELIVERY PARTNERS</span><h3>Make local journeys count.</h3><p>Connect with delivery requests, navigate familiar neighbourhoods and keep track of your work and earnings in one experience.</p><b>Move your community forward <ArrowUpRight size={15}/></b></article>
        <article><span>04 / WHOLESALERS</span><h3>Connect supply with local demand.</h3><p>Help retailers discover suppliers, request quotations and plan replenishment through a more connected wholesale network.</p><b>Strengthen the supply chain <ArrowUpRight size={15}/></b></article>
      </div>
    </section>

    <section className="wholesale-section" id="wholesale">
      <div className="wholesale-copy"><span className="eyebrow">BEYOND THE SHOP COUNTER</span><h2>Local commerce<br/>needs a stronger<br/><em>backbone.</em></h2><p>Behind every neighbourhood store is a supply network. VAZP aims to connect retailers and wholesalers, making it easier to discover suppliers, compare quotations and plan stock procurement.</p><a className="red-button" href="https://vazp.in/" target="_blank" rel="noreferrer">Explore the VAZP network <ArrowRight size={15}/></a></div>
      <div className="wholesale-visual"><div className="supply-node node-retail"><Store size={20}/><b>Local retailer</b><small>Stock &amp; demand</small></div><div className="supply-line"><span></span><span></span><span></span></div><div className="supply-node node-wholesale"><Package size={20}/><b>Wholesaler</b><small>Supply &amp; quotations</small></div><p>Illustrative wholesale connection</p></div>
    </section>

    <section className="faq-section">
      <div><span className="eyebrow red">A FEW THINGS TO KNOW</span><h2>Local commerce,<br/>made easier to understand.</h2></div>
      <div className="faq-list">
        <details><summary>What is VAZP?<span>+</span></summary><p>VAZP is a local-commerce platform concept that connects customers, neighbourhood retailers, delivery partners and wholesalers in one ecosystem.</p></details>
        <details><summary>Who can use VAZP?<span>+</span></summary><p>VAZP is designed for people who shop locally, independent retailers, delivery partners and wholesalers who supply local stores.</p></details>
        <details><summary>What can customers do on VAZP?<span>+</span></summary><p>The customer experience is designed around discovering nearby shops, browsing products, placing local orders and following delivery progress. Availability depends on the current launch and service area.</p></details>
        <details><summary>What tools are planned for retailers?<span>+</span></summary><p>The retailer experience is planned to include product and inventory management, order handling, billing, invoicing, sales insights and wholesale procurement support.</p></details>
        <details><summary>Is VAZP available everywhere in Kerala?<span>+</span></summary><p>Service availability and launch locations should be confirmed through VAZP's official updates. The Kerala illustration on this page is a brand visual, not a live coverage map.</p></details>
      </div>
    </section>

    <section className="journey-band" id="journey">
      <div className="kerala-block"><div className="map-wrap"><KeralaMap/><span className="map-caption">GOD’S OWN COUNTRY</span></div><div className="kerala-copy"><span className="eyebrow red">ROOTED IN OUR HOME</span><h2>Across<br/><em>Kerala</em></h2><p>Rooted in neighbourhoods, made for the way Kerala shops, works and moves.</p><a href="#about">Explore the idea <ArrowRight size={14}/></a></div></div>
      <div className="order-block"><span className="eyebrow red">ORDER JOURNEY</span><h2>{stages[stage].title}</h2><p>{stages[stage].copy}</p><div className="order-track">{stages.map(({label,time,Icon},i)=><button key={label} className={i<=stage?"track-step done":"track-step"} onClick={()=>setStage(i)} aria-label={label}><span className="track-icon"><Icon size={20}/></span><b>{label}</b><small>{time}</small></button>)}</div><a href="https://vazp.in/" target="_blank" rel="noreferrer" className="track-link">Discover VAZP <ArrowRight size={14}/></a></div>
    </section>

    <section className="closing" id="join">
      <div className="closing-copy"><span className="eyebrow">BE PART OF WHAT'S NEXT</span><h2>Join <em>VAZP</em><br/>and be a part of<br/><strong>Kerala's growth story.</strong></h2><p>Together, let's build a stronger, more connected Kerala.</p><a className="red-button" href="https://vazp.in/" target="_blank" rel="noreferrer">Join Now <ArrowRight size={16}/></a></div>
      <div className="closing-photo photo-one"><img src="https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=85" alt="Kerala backwaters and palms" loading="lazy" decoding="async"/></div>
      <div className="closing-photo photo-two"><img src="https://images.unsplash.com/photo-1593693411515-c20261bcad6e?auto=format&fit=crop&w=1000&q=88" alt="Traditional Kerala architecture" loading="lazy" decoding="async"/></div>
      <div className="closing-red"><strong>VAZP</strong><span>Local. Together.</span></div>
    </section>
    <a className="back-top" href="#top" aria-label="Back to top"><ChevronUp size={18}/></a><footer className="footer"><a className="footer-logo" href="#top">VAZP</a><span>About</span><span>Careers</span><span>Help</span><a href="https://vazp.in/" target="_blank" rel="noreferrer">Contact</a><div className="socials"><a href="https://instagram.com/" aria-label="Instagram">IG</a><a href="https://youtube.com/" aria-label="YouTube">YT</a><a href="https://linkedin.com/" aria-label="LinkedIn">in</a></div></footer>
  </main>;
}
export default App;
