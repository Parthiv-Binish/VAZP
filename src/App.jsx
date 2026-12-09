import React, { useState } from "react";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Bike, Check, ChevronDown, CircleHelp, MapPin, Menu, Package, Search, ShoppingBag, Store, X } from "lucide-react";
import AppShowcase from "./Experience.jsx";
import keralaMap from "./assets/kerala-districts.svg";

const roles = [
  { id: "customer", number: "01", name: "For customers", title: "Your local favourites, easier to find.", copy: "Discover neighbourhood shops, browse what is available and place an order with the people around you.", action: "Explore the customer experience", Icon: ShoppingBag, image: "https://images.pexels.com/photos/32877184/pexels-photo-32877184.jpeg?auto=compress&cs=tinysrgb&w=1200" },
  { id: "retailer", number: "02", name: "For retailers", title: "Run the shop. Not the paperwork.", copy: "Bring products, stock, orders and everyday shop operations into a clearer digital workflow.", action: "See the retailer tools", Icon: Store, image: "https://images.pexels.com/photos/35704478/pexels-photo-35704478.jpeg?auto=compress&cs=tinysrgb&w=1200" },
  { id: "delivery", number: "03", name: "For delivery partners", title: "Make every neighbourhood run count.", copy: "A planned delivery workflow that brings local requests, pickup details and drop-offs into one place.", action: "See the delivery journey", Icon: Bike, image: "https://images.pexels.com/photos/7363061/pexels-photo-7363061.jpeg?auto=compress&cs=tinysrgb&w=1200" },
  { id: "wholesale", number: "04", name: "For wholesalers", title: "Keep local shelves connected to supply.", copy: "Help retailers discover suppliers, request quotations and plan replenishment through a connected B2B flow.", action: "Explore wholesale", Icon: Package, image: "https://images.pexels.com/photos/32851822/pexels-photo-32851822.jpeg?auto=compress&cs=tinysrgb&w=1200" }
];

const faq = [
  ["What is VAZP?", "VAZP is a local-commerce ecosystem being developed to connect customers, neighbourhood retailers, delivery partners and wholesalers."],
  ["Can I order from shops near me today?", "The public website is an introduction to the VAZP platform. Live ordering and service availability should be confirmed through the official VAZP launch channels."],
  ["Is VAZP available throughout Kerala?", "Service coverage is still being confirmed. The map on this page shows Kerala's district geography only and does not mark active service areas."],
  ["What can a retailer use VAZP for?", "The planned retailer experience brings together product and inventory management, order handling, billing, sales visibility and wholesale procurement support."],
  ["How can I join as a delivery partner or wholesaler?", "Use the official VAZP contact and onboarding channels for current participation details. This page does not submit a live application."]
];

function Header() {
  const [open, setOpen] = useState(false);
  const links = [["The network", "#network"], ["How it works", "#journey"], ["Who it's for", "#people"], ["Kerala", "#kerala"]];
  return <header className="header">
    <a className="wordmark" href="#top" aria-label="VAZP home">vazp<span>®</span></a>
    <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>{open ? <X/> : <Menu/>}</button>
    <nav className={open ? "nav nav-open" : "nav"} aria-label="Main navigation">
      {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      <a className="nav-cta" href="https://vazp.in/" target="_blank" rel="noreferrer">Visit VAZP <ArrowUpRight size={15}/></a>
    </nav>
  </header>;
}

function Hero() {
  return <section className="hero" id="top">
    <div className="hero-topline"><span><i/> A LOCAL COMMERCE NETWORK</span><span>BUILT AROUND THE NEIGHBOURHOOD · KERALA</span></div>
    <div className="hero-grid">
      <div className="hero-copy">
        <p className="kicker">THE EVERYDAY, CONNECTED.</p>
        <h1>Good things<br/>are <em>closer.</em></h1>
        <p className="hero-intro">The shop around the corner. The people who run it. The delivery that brings it home. VAZP connects the moving parts of local commerce.</p>
        <div className="hero-actions"><a className="btn-red" href="#network">Get to know VAZP <ArrowRight size={17}/></a><a className="under-link" href="#journey">See how it works <ArrowDownRight size={16}/></a></div>
        <div className="hero-index"><span>01 / 04</span><span>LOCAL COMMERCE, IN A NEW LIGHT</span></div>
      </div>
      <div className="hero-visual">
        <img src="https://images.pexels.com/photos/38873001/pexels-photo-38873001.jpeg?auto=compress&cs=tinysrgb&w=1800" alt="A neighbourhood shop and the everyday commerce happening inside" fetchPriority="high"/>
        <div className="photo-stamp"><span>THE LOCAL<br/>WAY FORWARD</span><b>V.</b></div>
        <div className="hero-caption"><span>PEOPLE FIRST. LOCAL ALWAYS.</span><span>01 — VAZP / KERALA</span></div>
      </div>
    </div>
    <div className="ticker" aria-label="VAZP connects customers, retailers, delivery partners and wholesalers"><div className="ticker-track"><span>SHOP LOCAL</span><b>×</b><span>SELL SMARTER</span><b>×</b><span>DELIVER TOGETHER</span><b>×</b><span>SUPPLY BETTER</span><b>×</b><span>SHOP LOCAL</span><b>×</b><span>SELL SMARTER</span><b>×</b><span>DELIVER TOGETHER</span><b>×</b><span>SUPPLY BETTER</span><b>×</b></div></div>
  </section>;
}

function Network() {
  return <section className="network section-pad" id="network">
    <div className="section-head"><p className="eyebrow">01 — THE IDEA</p><h2>Local commerce<br/>doesn't work in silos.</h2></div>
    <div className="network-body"><p className="large-copy">It works because four sides show up for each other. VAZP is being built to bring those everyday connections into one network.</p><p className="small-copy">Not another storefront. A connected layer for the people, shops and supply that keep a neighbourhood moving.</p></div>
    <div className="loop-board">
      <div className="loop-center"><span>VAZP</span><small>THE LOCAL LOOP</small></div>
      <div className="loop-path path-a"/><div className="loop-path path-b"/>
      <div className="loop-node node-a"><ShoppingBag/><span>Customers</span><small>DISCOVER & ORDER</small></div>
      <div className="loop-node node-b"><Store/><span>Local shops</span><small>SELL & PREPARE</small></div>
      <div className="loop-node node-c"><Bike/><span>Delivery partners</span><small>PICK UP & DELIVER</small></div>
      <div className="loop-node node-d"><Package/><span>Wholesalers</span><small>SUPPLY & REPLENISH</small></div>
      <div className="loop-foot"><span>ONE NETWORK</span><span>FOUR CONNECTED ROLES</span><span>LOCAL BY DESIGN</span></div>
    </div>
  </section>;
}

function Journey() {
  const steps = [["01","Discover","Find a nearby shop and see what it offers.",Search],["02","Place an order","Choose what you need and send it to the shop.",ShoppingBag],["03","Shop prepares","The retailer gets the order ready.",Store],["04","Delivered locally","A delivery partner completes the journey.",Bike]];
  const [active,setActive] = useState(0);
  const StepIcon = steps[active][3];
  return <section className="journey section-pad" id="journey">
    <div className="journey-top"><p className="eyebrow">02 — THE CUSTOMER JOURNEY</p><span className="journey-note">AN ILLUSTRATIVE FLOW / NOT LIVE TRACKING</span></div>
    <div className="journey-layout"><div><h2>From a familiar<br/>shop to your <em>door.</em></h2><p className="journey-copy">A simple local order, with the people behind it visible at every step.</p><div className="step-tabs" role="tablist" aria-label="Order journey steps">{steps.map(([n,label],i)=><button key={n} className={active===i?"step-tab active":"step-tab"} role="tab" aria-selected={active===i} onClick={()=>setActive(i)}><span>{n}</span>{label}<ArrowUpRight size={14}/></button>)}</div></div>
      <div className="journey-detail"><div className="detail-top"><span>THE LOCAL LOOP / STEP {steps[active][0]}</span><span>0{active+1} — 04</span></div><div className="detail-icon"><StepIcon size={35}/></div><h3>{steps[active][1]}</h3><p>{steps[active][2]}</p><div className="detail-progress">{steps.map((s,i)=><i key={s[0]} className={i<=active?"filled":""}/>)}</div><div className="detail-bottom"><button disabled={active===0} onClick={()=>setActive(v=>v-1)}>Previous</button><button onClick={()=>setActive(v=>(v+1)%4)}>{active===3?"Replay journey":"Next step"} <ArrowRight size={15}/></button></div></div>
    </div>
  </section>;
}

function People() {
  const [selected,setSelected] = useState("customer");
  const role = roles.find(r=>r.id===selected);
  const RoleIcon = role.Icon;
  return <section className="people section-pad" id="people">
    <div className="people-heading"><div><p className="eyebrow">03 — FOUR SIDES OF ONE NETWORK</p><h2>One platform.<br/><em>Different everyday needs.</em></h2></div><p>Choose a side of local commerce to see where VAZP fits into the day.</p></div>
    <div className="people-tabs" role="tablist" aria-label="Choose an audience">{roles.map(({id,number,name,Icon})=><button key={id} className={selected===id?"people-tab selected":"people-tab"} role="tab" aria-selected={selected===id} onClick={()=>setSelected(id)}><span>{number}</span><Icon size={18}/>{name}<ArrowUpRight size={15}/></button>)}</div>
    <div className="people-feature" role="tabpanel"><div className="people-image"><img src={role.image} alt={role.name+" in a local commerce setting"} loading="lazy"/><span>{role.number} / 04</span></div><div className="people-content"><div className="people-label"><RoleIcon size={18}/><span>{role.name.toUpperCase()}</span></div><h3>{role.title}</h3><p>{role.copy}</p><a href="https://vazp.in/" target="_blank" rel="noreferrer">{role.action} <ArrowUpRight size={16}/></a><small>Feature availability and onboarding details should be confirmed with VAZP.</small></div></div>
  </section>;
}

function AppExperience() {
  return <section className="app-experience"><div className="section-pad app-exp-intro"><p className="eyebrow">04 — THE PRODUCT, IN CONTEXT</p><h2>Not just a promise.<br/><em>See the experience.</em></h2><p>Explore illustrative customer, retailer and delivery-partner screens. These are product concepts, not connected live accounts.</p></div><AppShowcase/></section>;
}

function Kerala() {
  const districts=["Kasaragod","Kannur","Wayanad","Kozhikode","Malappuram","Palakkad","Thrissur","Ernakulam","Idukki","Kottayam","Alappuzha","Pathanamthitta","Kollam","Thiruvananthapuram"];
  return <section className="kerala section-pad" id="kerala"><div className="kerala-copy"><p className="eyebrow">05 — WHERE THE STORY BEGINS</p><h2>Rooted here.<br/><em>Made to connect.</em></h2><p>Kerala is where the VAZP story begins. A place of closely connected communities, independent shops and everyday local networks.</p><div className="coverage-status"><i/>Service coverage is being confirmed.</div><p className="coverage-caveat">The map is geographic context only. It does not indicate active VAZP service locations.</p><a className="map-source" href="https://github.com/opendatakerala/kl_district" target="_blank" rel="noreferrer">District boundary source: Open Data Kerala <ArrowUpRight size={14}/></a></div><div className="kerala-map-wrap"><div className="map-topline"><span>KERALA / INDIA</span><span>14 DISTRICTS</span></div><img src={keralaMap} alt="Map of Kerala showing all 14 district boundaries; no service coverage is highlighted." loading="lazy"/><div className="districts">{districts.map((d,i)=><span key={d}><b>{String(i+1).padStart(2,"0")}</b>{d}</span>)}</div><div className="map-legend"><i/>Administrative district boundaries · Not service coverage</div></div></section>;
}

function FAQ() {
  const [open,setOpen]=useState(0);
  return <section className="faq section-pad"><div className="faq-title"><p className="eyebrow">06 — GOOD TO KNOW</p><h2>Clear answers.<br/><em>No guesswork.</em></h2><p>What VAZP is, who it's for and what is still being confirmed.</p></div><div className="faq-list">{faq.map(([q,a],i)=><div className={open===i?"faq-row open":"faq-row"} key={q}><button aria-expanded={open===i} onClick={()=>setOpen(open===i?-1:i)}><span>{String(i+1).padStart(2,"0")}</span>{q}<ChevronDown size={18}/></button>{open===i&&<p>{a}</p>}</div>)}</div></section>;
}

function Footer() {
  return <footer className="footer"><div className="footer-main section-pad"><div><a className="wordmark footer-wordmark" href="#top">vazp<span>®</span></a><p>Local commerce.<br/>Closer to home.</p></div><div className="footer-cta"><span>THE LOCAL LOOP STARTS HERE.</span><a href="https://vazp.in/" target="_blank" rel="noreferrer">Discover VAZP <ArrowUpRight size={18}/></a></div></div><div className="footer-bottom section-pad"><span>© {new Date().getFullYear()} VAZP</span><span>BUILT AROUND LOCAL COMMERCE</span><a href="#top">BACK TO TOP ↑</a></div></footer>;
}

export default function App() {
  return <main className="vazp"><Header/><Hero/><Network/><Journey/><People/><AppExperience/><Kerala/><FAQ/><Footer/></main>;
}
