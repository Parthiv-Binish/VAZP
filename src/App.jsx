import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, ShoppingBag, Store, Bike, Package, Check, Play, MapPin, Menu, X, Instagram, Youtube, Linkedin } from "lucide-react";

const roles = [
  { title: "Customers", copy: "Discover and order from nearby shops", Icon: ShoppingBag, image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=700&q=85" },
  { title: "Retailers", copy: "Grow your business with ease", Icon: Store, image: "https://images.unsplash.com/photo-1604719312566-8912e9c8a213?auto=format&fit=crop&w=700&q=85" },
  { title: "Delivery Partners", copy: "Deliver happiness across Kerala", Icon: Bike, image: "https://images.unsplash.com/photo- bike?auto=format&fit=crop&w=700&q=85" },
  { title: "Wholesalers", copy: "Reach more stores, grow bigger", Icon: Package, image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=700&q=85" }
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
  return <svg className="kerala-outline" viewBox="0 0 190 410" role="img" aria-label="Illustrative outline of Kerala with location markers">
    <path d="M65 7 88 22 91 49 111 72 103 96 121 119 110 145 127 170 112 194 126 220 110 246 114 270 96 295 95 322 78 347 73 375 55 400 42 383 47 356 35 333 44 307 35 282 51 255 44 229 60 204 54 179 70 153 64 128 78 104 71 80 83 56 72 33Z" fill="none" stroke="white" strokeWidth="2.5" strokeLinejoin="round"/>
    {[[82,102],[100,164],[91,213],[67,310],[55,367]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="10" fill="#e5232e"/><circle cx={x} cy={y} r="3" fill="white"/></g>)}
  </svg>;
}
function App() {
  const [stage, setStage] = useState(0);
  const [menu, setMenu] = useState(false);
  const links = [["For Customers","#ecosystem"],["For Shops","#ecosystem"],["For Partners","#journey"],["About","#about"]];
  return <main className="vazp">
    <header className="topbar" id="top">
      <a className="wordmark" href="#top">VAZP</a>
      <nav className={menu ? "main-nav open" : "main-nav"}>{links.map(([label,href])=><a href={href} key={label} onClick={()=>setMenu(false)}>{label}</a>)}</nav>
      <a className="nav-join" href="https://vazp.in/" target="_blank" rel="noreferrer">Join VAZP <ArrowRight size={15}/></a>
      <button className="mobile-menu" onClick={()=>setMenu(!menu)} aria-label="Toggle navigation">{menu?<X/>:<Menu/>}</button>
    </header>

    <section className="hero" id="about">
      <div className="hero-copy">
        <span className="eyebrow">LOCAL COMMERCE. CONNECTED.</span>
        <h1>Local<br/>Commerce.<br/><em>Powered<br/>by VAZP.</em></h1>
        <p>Discover. Order. Support local.<br/>Across Kerala.</p>
        <div className="hero-buttons"><a className="red-button" href="#ecosystem">Get Started <ArrowRight size={16}/></a><a className="watch-link" href="#journey"><span><Play size={12}/></span> Watch how it works</a></div>
      </div>
      <div className="hero-visual">
        <img src="https://images.unsplash.com/photo-1604719312566-8912e9c8a213?auto=format&fit=crop&w=1600&q=90" alt="A welcoming neighbourhood grocery store"/>
        <div className="hero-note">From your<br/>neighbourhood<br/>to your doorstep.</div>
      </div>
    </section>

    <section className="ecosystem" id="ecosystem">
      <div className="ecosystem-intro"><span className="eyebrow red">THE VAZP ECOSYSTEM</span><h2>A connected<br/>commerce network<br/>for Kerala</h2><p>Bringing together customers, local shops, delivery partners and wholesalers — on one powerful platform.</p><a className="under-link" href="#journey">Know more <ArrowRight size={14}/></a></div>
      <div className="role-flow">{roles.map(({title,copy,Icon,image},i)=><React.Fragment key={title}><Reveal delay={i*.08}><article className="role-card"><div className="role-image"><img src={image.replace("photo- bike","photo-1526367790999-0150786686a2")} alt=""/></div><span className="role-icon"><Icon size={19}/></span><h3>{title}</h3><p>{copy}</p></article></Reveal>{i!==roles.length-1&&<ArrowRight className="flow-arrow"/>}</React.Fragment>)}</div>
    </section>

    <section className="journey-band" id="journey">
      <div className="kerala-block"><KeralaMap/><div className="kerala-copy"><span className="eyebrow red">ROOTED IN OUR HOME</span><h2>Across<br/><em>Kerala</em></h2><p>From busy cities to quiet towns.<br/>VAZP is built around local life.</p><a href="#about">Explore the idea <ArrowRight size={14}/></a></div></div>
      <div className="order-block"><span className="eyebrow red">ORDER JOURNEY</span><h2>{stages[stage].title}</h2><p>{stages[stage].copy}</p><div className="order-track">{stages.map(({label,time,Icon},i)=><button key={label} className={i<=stage?"track-step done":"track-step"} onClick={()=>setStage(i)} aria-label={label}><span className="track-icon"><Icon size={20}/></span><b>{label}</b><small>{time}</small></button>)}</div><a href="https://vazp.in/" target="_blank" rel="noreferrer" className="track-link">Discover VAZP <ArrowRight size={14}/></a></div>
    </section>

    <section className="closing" id="join">
      <div className="closing-copy"><span className="eyebrow">BE PART OF WHAT'S NEXT</span><h2>Join <em>VAZP</em><br/>and be a part of<br/><strong>Kerala's growth story.</strong></h2><p>Together, let's build a stronger, more connected Kerala.</p><a className="red-button" href="https://vazp.in/" target="_blank" rel="noreferrer">Join Now <ArrowRight size={16}/></a></div>
      <div className="closing-photo photo-one"><img src="https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=85" alt="Kerala backwaters and palms"/></div>
      <div className="closing-photo photo-two"><img src="https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=900&q=85" alt="Traditional Kerala architecture"/></div>
      <div className="closing-red"><strong>VAZP</strong><span>Local. Together.</span></div>
    </section>
    <footer className="footer"><a className="footer-logo" href="#top">VAZP</a><span>About</span><span>Careers</span><span>Help</span><a href="https://vazp.in/" target="_blank" rel="noreferrer">Contact</a><div className="socials"><a href="https://instagram.com/" aria-label="Instagram"><Instagram/></a><a href="https://youtube.com/" aria-label="YouTube"><Youtube/></a><a href="https://linkedin.com/" aria-label="LinkedIn"><Linkedin/></a></div></footer>
  </main>;
}
export default App;
