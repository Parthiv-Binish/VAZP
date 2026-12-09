import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight, ArrowUpRight, Menu, X, ShoppingBag, Store, Bike, Package,
  Search, MapPin, Check, ChevronDown, MoveUpRight
} from "lucide-react";
import keralaDistricts from "./assets/kerala-districts.svg";
import AppShowcase from "./Experience.jsx";

const audience = [
  {
    number: "01", name: "Customers", eyebrow: "DISCOVER LOCAL",
    title: "The shops you need, closer than you think.",
    copy: "Find neighbourhood stores, explore what they offer and place local orders from one convenient experience.",
    Icon: ShoppingBag,
    image: "https://images.pexels.com/photos/32877184/pexels-photo-32877184.jpeg?auto=compress&cs=tinysrgb&w=1100",
    imageAlt: "Fresh produce arranged at a neighbourhood grocery shop"
  },
  {
    number: "02", name: "Retailers", eyebrow: "RUN YOUR SHOP",
    title: "Bring everyday shopkeeping into one place.",
    copy: "A planned set of tools for products, inventory, orders, billing and a clearer view of day-to-day retail.",
    Icon: Store,
    image: "https://images.pexels.com/photos/35704478/pexels-photo-35704478.jpeg?auto=compress&cs=tinysrgb&w=1100",
    imageAlt: "Shelves inside a local retail store"
  },
  {
    number: "03", name: "Delivery partners", eyebrow: "MOVE LOCAL",
    title: "Make neighbourhood journeys count.",
    copy: "Connect with local delivery requests, navigate familiar streets and keep work details together.",
    Icon: Bike,
    image: "https://images.pexels.com/photos/7363061/pexels-photo-7363061.jpeg?auto=compress&cs=tinysrgb&w=1100",
    imageAlt: "Delivery rider travelling through a city street"
  },
  {
    number: "04", name: "Wholesalers", eyebrow: "SUPPLY THE NETWORK",
    title: "Connect local retailers with the supply behind them.",
    copy: "Help shops discover suppliers, request quotations and plan replenishment through a connected wholesale network.",
    Icon: Package,
    image: "https://images.pexels.com/photos/32851822/pexels-photo-32851822.jpeg?auto=compress&cs=tinysrgb&w=1100",
    imageAlt: "Organised wholesale warehouse inventory"
  }
];

const faqs = [
  ["What is VAZP?", "VAZP is a local-commerce platform being developed to connect customers, neighbourhood retailers, delivery partners and wholesalers."],
  ["Who is VAZP designed for?", "The network is designed for people who shop locally, independent retailers, delivery partners and wholesalers who supply local stores."],
  ["What can customers do through VAZP?", "The planned customer experience focuses on discovering nearby shops, browsing their products, placing local orders and following the fulfilment journey."],
  ["What tools are planned for retailers?", "The retailer experience is planned to include product and inventory management, order handling, billing, invoicing, sales insights and wholesale procurement support."],
  ["Is VAZP available across Kerala?", "Service availability is still being confirmed. The map shows Kerala's district boundaries for geographic context only; it does not indicate active service coverage."]
];

function Reveal({ children, className = "", delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    ["How it works", "#how-it-works"],
    ["For shops", "#retailers"],
    ["Delivery partners", "#delivery"],
    ["Wholesale", "#wholesale"]
  ];
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="VAZP home">VAZP<span>.</span></a>
      <nav className={open ? "primary-nav is-open" : "primary-nav"} aria-label="Main navigation">
        {links.map(([label, href]) => (
          <a href={href} key={label} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <a className="mobile-nav-cta" href="https://vazp.in/" target="_blank" rel="noreferrer">Visit VAZP <ArrowUpRight size={15}/></a>
      </nav>
      <a className="header-cta" href="https://vazp.in/" target="_blank" rel="noreferrer">Visit VAZP <ArrowUpRight size={15}/></a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open}>
        {open ? <X size={22}/> : <Menu size={22}/>}
      </button>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero-section" id="top">
      <div className="hero-inner">
        <Reveal className="hero-content">
          <p className="eyebrow"><span className="eyebrow-mark"/> LOCAL COMMERCE, CONNECTED</p>
          <h1>Your neighbourhood,<br/><em>connected.</em></h1>
          <p className="hero-description">Discover nearby shops. Make local orders. Connect the people and businesses that keep neighbourhoods moving.</p>
          <div className="hero-actions">
            <a className="button-primary" href="#how-it-works">Explore VAZP <ArrowRight size={17}/></a>
            <a className="text-link" href="#network">Get to know the network <ArrowUpRight size={16}/></a>
          </div>
          <div className="hero-footnote"><span className="hero-footnote-line"/> Built around local commerce in Kerala</div>
        </Reveal>
        <Reveal className="hero-art" delay={0.12}>
          <div className="hero-photo">
            <img src="https://images.pexels.com/photos/38873001/pexels-photo-38873001.jpeg?auto=compress&cs=tinysrgb&w=1600" alt="A traditional neighbourhood shop in Thiruvananthapuram, Kerala" fetchPriority="high"/>
          </div>
          <div className="hero-image-caption"><span>LOCAL STORES</span><span>LOCAL CONNECTIONS</span></div>
          <div className="discovery-note">
            <div className="discovery-icon"><Search size={17}/></div>
            <div><strong>Find your nearby favourites</strong><small>Local discovery, made simpler.</small></div>
            <ArrowUpRight size={17}/>
          </div>
        </Reveal>
      </div>
      <div className="hero-bottom-rule"><span>01</span><span>LOCAL FIRST, DIGITAL FORWARD</span><span>SCROLL TO EXPLORE ↓</span></div>
    </section>
  );
}

function NetworkSection() {
  return (
    <section className="network-section section-pad" id="network">
      <div className="section-intro">
        <p className="eyebrow">THE VAZP NETWORK</p>
        <h2>One local ecosystem.<br/><em>Four connected experiences.</em></h2>
      </div>
      <div className="network-copy">
        <p>Local commerce works because people, shops and suppliers work together. VAZP is being built to bring those connections into one shared network.</p>
        <a className="text-link" href="#how-it-works">See how it connects <ArrowRight size={16}/></a>
      </div>
      <div className="network-diagram" aria-label="VAZP connects customers, retailers, delivery partners and wholesalers">
        <div className="network-center"><span>VAZP</span><small>LOCAL COMMERCE NETWORK</small></div>
        <div className="network-orbit orbit-one"><span className="orbit-dot"/></div>
        <div className="network-node node-customer"><ShoppingBag/><span>Customers</span></div>
        <div className="network-node node-retailer"><Store/><span>Retailers</span></div>
        <div className="network-node node-delivery"><Bike/><span>Delivery partners</span></div>
        <div className="network-node node-wholesale"><Package/><span>Wholesalers</span></div>
        <div className="network-caption">A connected network, designed around local needs.</div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    ["01", "Discover", "Customers find nearby stores and explore what they offer.", Search],
    ["02", "Order", "A customer places an order with a local retailer.", ShoppingBag],
    ["03", "Prepare", "The retailer receives and prepares the order.", Store],
    ["04", "Deliver", "A delivery partner completes the local journey.", Bike]
  ];
  return (
    <section className="journey-section section-pad" id="how-it-works">
      <div className="journey-heading">
        <p className="eyebrow">HOW LOCAL ORDERS MOVE</p>
        <h2>From a nearby shop<br/>to your <em>doorstep.</em></h2>
        <p className="journey-lead">A simple view of the customer order journey VAZP is designed to support.</p>
      </div>
      <div className="journey-steps">
        {steps.map(([num, title, copy, Icon], index) => (
          <Reveal className="journey-step" key={num} delay={index * 0.07}>
            <div className="journey-step-top"><span>{num}</span><Icon size={21}/></div>
            <h3>{title}</h3>
            <p>{copy}</p>
          </Reveal>
        ))}
      </div>
      <p className="journey-disclaimer"><span/> Illustrative journey — not a live order or tracking screen.</p>
    </section>
  );
}

function AudienceSection() {
  return (
    <section className="audience-section" aria-labelledby="audience-heading">
      <div className="audience-top section-pad">
        <div><p className="eyebrow">MADE FOR EVERY SIDE OF LOCAL COMMERCE</p><h2 id="audience-heading">A better-connected<br/><em>neighbourhood.</em></h2></div>
        <p>Different people. Different everyday needs. One network designed to bring them closer.</p>
      </div>
      <div className="audience-list">
        {audience.map(({ number, name, eyebrow, title, copy, Icon, image, imageAlt }, index) => (
          <article className={"audience-row audience-row-" + number} id={name === "Retailers" ? "retailers" : name === "Delivery partners" ? "delivery" : name === "Wholesalers" ? "wholesale" : undefined} key={number}>
            <div className="audience-image"><img src={image} alt={imageAlt} loading="lazy" decoding="async"/><span className="audience-image-number">{number}</span></div>
            <div className="audience-text">
              <p className="eyebrow"><Icon size={15}/> {eyebrow}</p>
              <h3>{title}</h3>
              <p className="audience-description">{copy}</p>
              <span className="audience-role">{name}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function WholesaleSection() {
  return (
    <section className="wholesale-section section-pad">
      <div className="wholesale-text">
        <p className="eyebrow">BEHIND EVERY LOCAL SHOP</p>
        <h2>Local shelves need<br/>a connected <em>backbone.</em></h2>
        <p>VAZP also looks beyond the shop counter — connecting retailers and wholesalers through a planned supply experience for supplier discovery, quotations and stock replenishment.</p>
        <a className="text-link" href="#wholesale">Explore the wholesale network <ArrowUpRight size={16}/></a>
      </div>
      <div className="supply-flow">
        <div className="supply-entity"><span className="supply-icon"><Store/></span><div><small>LOCAL BUSINESS</small><strong>Retailer</strong><span>Stock requirements</span></div></div>
        <div className="supply-connector"><span/><span/><span/><span/></div>
        <div className="supply-entity"><span className="supply-icon supply-icon-red"><Package/></span><div><small>SUPPLY NETWORK</small><strong>Wholesaler</strong><span>Products & quotations</span></div></div>
        <p className="supply-note">A separate B2B journey within the wider VAZP ecosystem.</p>
      </div>
    </section>
  );
}

function CoverageSection() {
  const districts = ["Kasaragod", "Kannur", "Wayanad", "Kozhikode", "Malappuram", "Palakkad", "Thrissur", "Ernakulam", "Idukki", "Kottayam", "Alappuzha", "Pathanamthitta", "Kollam", "Thiruvananthapuram"];
  return (
    <section className="coverage-section section-pad" id="coverage">
      <div className="coverage-copy">
        <p className="eyebrow">ROOTED IN KERALA</p>
        <h2>Local by nature.<br/><em>Connected by design.</em></h2>
        <p>Kerala is where the VAZP story begins. We want to make neighbourhood commerce easier to discover and more connected, one local community at a time.</p>
        <div className="coverage-status"><span className="status-indicator"/> Service coverage details are being confirmed.</div>
        <p className="coverage-note">The map shows district boundaries for geographic context only. No district is currently marked as an active VAZP service area.</p>
        <a className="coverage-source" href="https://github.com/opendatakerala/kl_district" target="_blank" rel="noreferrer">District boundary data: Open Data Kerala / OpenStreetMap <ArrowUpRight size={13}/></a>
      </div>
      <div className="coverage-visual">
        <div className="map-heading"><span>KERALA</span><span>14 DISTRICTS</span></div>
        <img className="kerala-district-map" src={keralaDistricts} alt="Kerala map divided into its 14 district boundaries. No service areas are highlighted." loading="lazy"/>
        <div className="district-list">{districts.map((district, i) => <span key={district}><small>{String(i + 1).padStart(2, "0")}</small>{district}</span>)}</div>
        <div className="map-legend"><span/><p>District boundary · Coverage not yet confirmed</p></div>
      </div>
    </section>
  );
}

function FAQSection() {
  return (
    <section className="faq-section section-pad">
      <div className="faq-heading"><p className="eyebrow">GOOD TO KNOW</p><h2>Questions, <em>answered.</em></h2><p>A little more about the VAZP network and what it is being built to do.</p></div>
      <div className="faq-items">
        {faqs.map(([q, a], i) => <details key={q} className="faq-item">
          <summary><span className="faq-index">{String(i + 1).padStart(2, "0")}</span>{q}<ChevronDown size={18}/></summary>
          <p>{a}</p>
        </details>)}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <a className="brand footer-brand" href="#top">VAZP<span>.</span></a>
        <p>Local commerce, connected.<br/>Built around the neighbourhood.</p>
        <a className="footer-visit" href="https://vazp.in/" target="_blank" rel="noreferrer">Visit vazp.in <ArrowUpRight size={15}/></a>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} VAZP</span><span>Made for local commerce.</span><a href="#top">Back to top ↑</a></div>
    </footer>
  );
}

export default function App() {
  return (
    <main className="vazp-site">
      <Header/>
      <Hero/>
      <NetworkSection/>
      <HowItWorks/>
      <AppShowcase/>
      <AudienceSection/>
      <WholesaleSection/>
      <CoverageSection/>
      <FAQSection/>
      <Footer/>
    </main>
  );
}
