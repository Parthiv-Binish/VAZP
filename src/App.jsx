import React, { useState } from "react";
import { ArrowRight, ArrowUpRight, Bike, Check, ChevronDown, Clock3, MapPin, Menu, Package, Search, ShoppingBag, Store, Truck, X } from "lucide-react";
import AppShowcase from "./Experience.jsx";
import keralaMap from "./assets/kerala-districts.svg";

const categories = [
  { name: "Groceries", sub: "Daily essentials", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=700&q=85" },
  { name: "Fresh food", sub: "Fruit & vegetables", image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=700&q=85" },
  { name: "Pharmacy", sub: "Health essentials", image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=700&q=85" },
  { name: "Fashion", sub: "Style & everyday", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=85" },
  { name: "Home & living", sub: "For your space", image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=700&q=85" },
  { name: "More nearby", sub: "Explore local shops", image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=700&q=85" }
];

const roles = [
  { id: "customer", label: "Customer app", title: "Everything nearby, in one place.", copy: "Browse local stores, discover everyday essentials and place an order with neighbourhood businesses.", Icon: ShoppingBag, image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1100&q=85", points: ["Explore shops and categories", "Build a simple cart", "Follow order progress"] },
  { id: "shop", label: "Shop app", title: "Your shop, ready for more.", copy: "A clearer way for local retailers to manage products, incoming orders and daily operations.", Icon: Store, image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1100&q=85", points: ["Manage products and stock", "Receive and prepare orders", "Keep daily work organised"] },
  { id: "delivery", label: "Delivery app", title: "Every pickup. Every doorstep.", copy: "A focused delivery-partner workflow for accepting tasks, collecting orders and completing local drops.", Icon: Bike, image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1100&q=85", points: ["View assigned deliveries", "Confirm pickup", "Complete the drop-off"] },
  { id: "wholesale", label: "Wholesale", title: "A better link to local supply.", copy: "Help retailers connect with suppliers, review products and plan replenishment.", Icon: Package, image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1100&q=85", points: ["Showcase wholesale catalogue", "Receive retailer enquiries", "Support repeat procurement"] }
];

const faqs = [
  ["What is VAZP?", "VAZP is a local-commerce platform being developed to connect customers, neighbourhood retailers, delivery partners and wholesalers."],
  ["Can I place a live order now?", "This website introduces the VAZP experience. Please check the official VAZP channels for current launch and ordering availability."],
  ["Does the map show live service areas?", "No. It shows Kerala's district geography for context only. Active service coverage is still being confirmed."],
  ["Who can use VAZP?", "The platform is designed for customers, local retailers, delivery partners and wholesale suppliers."]
];

function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><a className="logo" href="#home">VAZP<span>.</span></a><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button><nav className={open ? "main-nav is-open" : "main-nav"}><a href="#categories" onClick={()=>setOpen(false)}>Explore</a><a href="#how" onClick={()=>setOpen(false)}>How it works</a><a href="#apps" onClick={()=>setOpen(false)}>Our apps</a><a href="#kerala" onClick={()=>setOpen(false)}>Kerala</a><a className="header-cta" href="https://vazp.in/" target="_blank" rel="noreferrer">Visit VAZP <ArrowUpRight size={15}/></a></nav></header>;
}

function Hero() {
  return <section className="hero-commerce" id="home"><div className="hero-content"><div className="live-label"><i/> LOCAL COMMERCE, MADE SIMPLE</div><h1>Your neighbourhood.<br/><span>At your fingertips.</span></h1><p>Shop from the stores around you. Discover everyday essentials, support local businesses and get what you need delivered closer to home.</p><div className="hero-buttons"><a className="primary-btn" href="#categories">Explore the experience <ArrowRight size={18}/></a><a className="secondary-btn" href="#how">How VAZP works</a></div><div className="hero-proof"><div><strong>01</strong><span>Discover local shops</span></div><div><strong>02</strong><span>Order with ease</span></div><div><strong>03</strong><span>Get it delivered</span></div></div></div><div className="hero-art"><img className="hero-photo" src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1300&q=90" alt="Fresh produce in a neighbourhood grocery store"/><div className="floating-card card-discover"><span className="mini-icon"><MapPin size={17}/></span><div><b>Local finds</b><small>Discover shops around you</small></div></div><div className="floating-card card-order"><span className="mini-icon red"><ShoppingBag size={17}/></span><div><b>One simple order</b><small>From local to your door</small></div><Check size={18} className="tick"/></div><div className="hero-tag">LOCAL STORES <b>×</b> EVERYDAY NEEDS</div></div></section>;
}

function CategorySection() {
  return <section className="category-section section-wrap" id="categories"><div className="section-title"><div><span className="eyebrow">DISCOVER YOUR LOCAL</span><h2>Good things are <em>around you.</em></h2></div><p>From daily essentials to little discoveries, explore the kinds of stores and services VAZP brings together.</p></div><div className="category-grid">{categories.map((c,i)=><a className="category-card" href="https://vazp.in/" target="_blank" rel="noreferrer" key={c.name}><div className="category-image"><img src={c.image} alt={c.name} loading="lazy"/><span>0{i+1}</span></div><div className="category-info"><div><h3>{c.name}</h3><p>{c.sub}</p></div><span className="round-arrow"><ArrowUpRight size={17}/></span></div></a>)}</div><p className="category-note">Illustrative categories · Actual availability depends on your location and participating stores.</p></section>;
}

function HowItWorks() {
  const steps = [{title:"Find your store",copy:"Explore nearby shops and browse the products they offer.",Icon:Search},{title:"Add what you need",copy:"Choose your items and send your order to the local shop.",Icon:ShoppingBag},{title:"Your shop gets it ready",copy:"The retailer receives the request and prepares your items.",Icon:Store},{title:"Delivered to your door",copy:"A delivery partner completes the local journey.",Icon:Truck}];
  const [active,setActive] = useState(0);
  const Current = steps[active].Icon;
  return <section className="how-section" id="how"><div className="section-wrap"><div className="section-title light"><div><span className="eyebrow">A SIMPLE WAY TO SHOP LOCAL</span><h2>From nearby store<br/>to <em>your doorstep.</em></h2></div><p>A straightforward flow that keeps the customer, shop and delivery partner connected.</p></div><div className="steps-layout"><div className="steps-list">{steps.map((s,i)=><button key={s.title} className={active===i?"step-row active":"step-row"} onClick={()=>setActive(i)}><span className="step-number">0{i+1}</span><span className="step-name">{s.title}</span><ArrowRight size={17}/></button>)}</div><div className="step-preview"><div className="preview-top"><span>HOW YOUR ORDER MOVES</span><span>STEP 0{active+1} / 04</span></div><div className="preview-graphic"><div className="preview-orbit"><Current size={46}/></div><div className="preview-path"/></div><h3>{steps[active].title}</h3><p>{steps[active].copy}</p><div className="step-progress">{steps.map((s,i)=><i key={s.title} className={i<=active?"done":""}/>)}</div><div className="preview-actions"><button disabled={active===0} onClick={()=>setActive(n=>n-1)}>Back</button><button onClick={()=>setActive(n=>(n+1)%4)}>{active===3?"Start again":"Next step"} <ArrowRight size={15}/></button></div></div></div></div></section>;
}

function AppsSection() {
  const [selected,setSelected] = useState("customer");
  const role = roles.find(r=>r.id===selected);
  const Icon = role.Icon;
  return <section className="apps-section section-wrap" id="apps"><div className="section-title"><div><span className="eyebrow">ONE NETWORK, FOUR EXPERIENCES</span><h2>Built for everyone<br/>in the <em>local loop.</em></h2></div><p>Different people. Different everyday needs. One connected local-commerce platform.</p></div><div className="app-tabs">{roles.map(r=><button key={r.id} className={selected===r.id?"app-tab active":"app-tab"} onClick={()=>setSelected(r.id)}><r.Icon size={18}/>{r.label}</button>)}</div><div className="app-feature"><div className="app-feature-image"><img src={role.image} alt={role.label} loading="lazy"/><span className="image-label">VAZP / {role.label.toUpperCase()}</span></div><div className="app-feature-copy"><span className="feature-icon"><Icon size={22}/></span><h3>{role.title}</h3><p>{role.copy}</p><ul>{role.points.map(p=><li key={p}><Check size={16}/>{p}</li>)}</ul><a href="https://vazp.in/" target="_blank" rel="noreferrer">Discover VAZP <ArrowUpRight size={16}/></a><small>Concept overview. Product availability and features may vary by launch phase.</small></div></div><div className="phone-showcase"><div><span className="eyebrow">A CLOSER LOOK</span><h3>Designed around<br/>real everyday tasks.</h3><p>Explore the illustrative app journeys below.</p></div><AppShowcase/></div></section>;
}

function KeralaSection() {
  const districts=["Kasaragod","Kannur","Wayanad","Kozhikode","Malappuram","Palakkad","Thrissur","Ernakulam","Idukki","Kottayam","Alappuzha","Pathanamthitta","Kollam","Thiruvananthapuram"];
  return <section className="kerala-section section-wrap" id="kerala"><div className="kerala-intro"><span className="eyebrow">ROOTED IN KERALA</span><h2>Local at heart.<br/><em>Connected by design.</em></h2><p>Kerala's neighbourhoods are full of independent shops, familiar faces and everyday connections. VAZP is being built around that local spirit.</p><div className="coverage-note"><MapPin size={17}/><span><b>Coverage information is being confirmed.</b><small>This is a district reference map, not a live service-area map.</small></span></div></div><div className="kerala-visual"><div className="map-heading"><b>KERALA</b><span>14 DISTRICTS</span></div><img src={keralaMap} alt="Kerala map showing the outlines of its 14 districts" loading="lazy"/><div className="district-list">{districts.map((d,i)=><span key={d}><b>{String(i+1).padStart(2,"0")}</b>{d}</span>)}</div></div></section>;
}

function FAQ() {
  const [open,setOpen] = useState(0);
  return <section className="faq-section section-wrap"><div><span className="eyebrow">GOOD TO KNOW</span><h2>Questions?<br/><em>We've got you.</em></h2></div><div className="faq-list">{faqs.map(([q,a],i)=><div className="faq-item" key={q}><button onClick={()=>setOpen(open===i?-1:i)} aria-expanded={open===i}><span>{q}</span><ChevronDown size={18}/></button>{open===i&&<p>{a}</p>}</div>)}</div></section>;
}

function Footer() {
  return <footer className="site-footer"><div className="section-wrap footer-main"><div><a className="logo footer-logo" href="#home">VAZP<span>.</span></a><h2>Local commerce.<br/>Closer to home.</h2></div><div className="footer-right"><span>DISCOVER WHAT'S POSSIBLE</span><a href="https://vazp.in/" target="_blank" rel="noreferrer">Visit VAZP <ArrowUpRight size={18}/></a></div></div><div className="section-wrap footer-bottom"><span>© {new Date().getFullYear()} VAZP</span><span>MADE FOR LOCAL COMMERCE</span><a href="#home">BACK TO TOP ↑</a></div></footer>;
}

export default function App() { return <main className="commerce-site"><Header/><Hero/><CategorySection/><HowItWorks/><AppsSection/><KeralaSection/><FAQ/><Footer/></main>; }
