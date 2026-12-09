import React, { useState } from "react";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Bike, Check, ChevronDown, MapPin, Menu, Package, Search, ShoppingBag, Store, Truck, X, Zap } from "lucide-react";
import AppShowcase from "./Experience.jsx";
import keralaMap from "./assets/kerala-districts.svg";

const categories = [
  { name: "Fresh & grocery", note: "The everyday good stuff", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=88", className: "cat-wide", number: "01" },
  { name: "Food & cravings", note: "A little something delicious", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=88", className: "cat-tall", number: "02" },
  { name: "Style & living", note: "Find your kind of local", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=88", className: "cat-small", number: "03" },
  { name: "Health & essentials", note: "The things you need, nearby", image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=900&q=88", className: "cat-small", number: "04" }
];

const roles = [
  { id: "customer", label: "Customer", title: "Your local world, one tap away.", copy: "Discover nearby stores, find everyday essentials and follow your order from shop to doorstep.", Icon: ShoppingBag, image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1100&q=88", points: ["Explore nearby stores", "Build a simple cart", "Follow every order"] },
  { id: "shop", label: "Shop partner", title: "Make your shop everyone's next stop.", copy: "A focused space for local retailers to manage products, receive orders and grow their reach.", Icon: Store, image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1100&q=88", points: ["Manage products and stock", "Receive incoming orders", "Keep daily work moving"] },
  { id: "delivery", label: "Delivery partner", title: "Keep the neighbourhood moving.", copy: "A clear delivery workflow for accepting tasks, collecting orders and completing local drops.", Icon: Bike, image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1100&q=88", points: ["View delivery tasks", "Confirm each pickup", "Complete each drop-off"] },
  { id: "wholesale", label: "Wholesale", title: "Good supply starts with a better link.", copy: "Connect retailers and suppliers with a simpler way to explore products and plan replenishment.", Icon: Package, image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1100&q=88", points: ["Showcase your catalogue", "Connect with retailers", "Support repeat supply"] }
];

const faqs = [
  ["What is VAZP?", "VAZP is a local-commerce platform being developed to connect customers, neighbourhood retailers, delivery partners and wholesalers."],
  ["Can I place a live order now?", "This website introduces the VAZP experience. Please check official VAZP channels for current launch and ordering availability."],
  ["Does the map show live service areas?", "No. It shows Kerala's district geography for context only. Active service coverage is still being confirmed."],
  ["Who can use VAZP?", "VAZP is designed for customers, local retailers, delivery partners and wholesale suppliers."]
];

function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><a className="logo" href="#home" aria-label="VAZP home">vazp<span>®</span></a><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button><nav className={open ? "main-nav is-open" : "main-nav"}><a href="#discover" onClick={()=>setOpen(false)}>Discover</a><a href="#flow" onClick={()=>setOpen(false)}>The flow</a><a href="#apps" onClick={()=>setOpen(false)}>For everyone</a><a href="#kerala" onClick={()=>setOpen(false)}>Our roots</a><a className="header-cta" href="https://vazp.in/" target="_blank" rel="noreferrer">Meet VAZP <ArrowUpRight size={15}/></a></nav></header>;
}

function Hero() {
  return <section className="hero-stage" id="home"><div className="hero-topline"><span><i/> LOCAL COMMERCE, RECONNECTED</span><span>MADE FOR EVERYDAY LIFE / 01—04</span></div><div className="hero-main"><div className="hero-copy"><p className="hero-kicker">THE WORLD AROUND YOU, OPENED UP.</p><h1>LOCAL<br/><span>LOOKS</span><br/>GOOD.</h1><p className="hero-description">Your favourite shops. Everyday essentials. The people behind them. All coming together, closer to home.</p><div className="hero-actions"><a className="hero-button" href="#discover">Explore the VAZP world <ArrowUpRight size={19}/></a><a className="hero-scroll" href="#discover"><span>SCROLL TO DISCOVER</span><ArrowDownRight size={18}/></a></div></div><div className="hero-collage"><div className="hero-photo-main"><img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1300&q=90" alt="Colourful fresh produce at a neighbourhood market"/></div><div className="hero-photo-small"><img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=700&q=88" alt="Independent local retail store"/></div><div className="hero-stamp"><span>GOOD<br/>THINGS</span><b>ARE<br/>CLOSER</b><i><ArrowUpRight size={24}/></i></div><div className="hero-note"><span className="note-dot"/> YOUR NEIGHBOURHOOD, IN MOTION</div></div></div><div className="hero-bottomline"><span>DISCOVER LOCAL</span><span>SHOP INDEPENDENT</span><span>STAY CONNECTED</span><span className="hero-bottom-mark">V<span>.</span></span></div></section>;
}

function Marquee() {
  return <div className="marquee-band" aria-label="Local commerce, closer to home"><div className="marquee-track">{Array.from({length:4},(_,i)=><span key={i}>LOCAL IS THE NEW EVERYWHERE <b>✳</b> GOOD THINGS ARE CLOSER <b>✳</b> </span>)}</div></div>;
}

function Discover() {
  return <section className="discover-section section-wrap" id="discover"><div className="section-heading"><div><span className="section-index">01 / THE LOCAL MIX</span><h2>FIND YOUR<br/><em>EVERYDAY.</em></h2></div><p>Big errands. Tiny cravings. Last-minute essentials. The good stuff is already around you.</p></div><div className="category-mosaic">{categories.map(c=><a className={`category-tile ${c.className}`} href="https://vazp.in/" target="_blank" rel="noreferrer" key={c.name}><img src={c.image} alt={c.name} loading="lazy"/><span className="tile-number">{c.number}</span><span className="tile-shade"/><span className="tile-caption"><span><small>{c.note}</small><b>{c.name}</b></span><i><ArrowUpRight size={22}/></i></span></a>)}</div><p className="mosaic-footnote">A SNAPSHOT OF WHAT LOCAL CAN LOOK LIKE <span>ACTUAL AVAILABILITY VARIES BY LOCATION</span></p></section>;
}

function Flow() {
  const steps=[{title:"Discover",copy:"Find the stores, services and everyday things around you.",Icon:Search,tag:"THE NEIGHBOURHOOD"},{title:"Choose",copy:"Explore what you need and build an order without the fuss.",Icon:ShoppingBag,tag:"YOUR PICKS"},{title:"Prepare",copy:"The local shop receives your order and gets it ready.",Icon:Store,tag:"THE LOCAL SHOP"},{title:"Arrive",copy:"A delivery partner brings the order closer to home.",Icon:Truck,tag:"YOUR DOORSTEP"}];
  const [active,setActive]=useState(0); const Current=steps[active].Icon;
  return <section className="flow-section" id="flow"><div className="flow-inner section-wrap"><div className="flow-heading"><span className="section-index">02 / THE VAZP FLOW</span><h2>FOUR MOVES.<br/><em>ONE LOCAL LOOP.</em></h2><p>Simple by design. Connected from the first tap to the final handoff.</p></div><div className="flow-interaction"><div className="flow-steps">{steps.map((s,i)=><button key={s.title} className={active===i?"flow-step active":"flow-step"} onClick={()=>setActive(i)}><span>0{i+1}</span><b>{s.title}</b><ArrowUpRight size={17}/></button>)}</div><div className="flow-display"><div className="flow-display-top"><span>HOW IT COMES TOGETHER</span><span>0{active+1} / 04</span></div><div className="flow-orbit"><div className="orbit-ring ring-one"/><div className="orbit-ring ring-two"/><div className="orbit-core"><Current size={43}/></div><span className="orbit-label">{steps[active].tag}</span></div><h3>{steps[active].title}<span>.</span></h3><p>{steps[active].copy}</p><div className="flow-controls"><div className="flow-progress">{steps.map((s,i)=><i key={s.title} className={i<=active?"filled":""}/>)}</div><button onClick={()=>setActive((active+1)%4)}>{active===3?"REPLAY THE LOOP":"NEXT MOVE"} <ArrowRight size={16}/></button></div></div></div></div></section>;
}

function Apps() {
  const [selected,setSelected]=useState("customer"); const role=roles.find(r=>r.id===selected); const Icon=role.Icon;
  return <section className="ecosystem-section section-wrap" id="apps"><div className="section-heading"><div><span className="section-index">03 / EVERYONE IN</span><h2>ONE NETWORK.<br/><em>MANY ROLES.</em></h2></div><p>Different screens for different people. One connected experience underneath it all.</p></div><div className="role-switch">{roles.map(r=><button key={r.id} className={selected===r.id?"role-pill active":"role-pill"} onClick={()=>setSelected(r.id)}><r.Icon size={17}/>{r.label}</button>)}</div><div className="role-feature" key={selected}><div className="role-image"><img src={role.image} alt={role.label} loading="lazy"/><span className="role-image-tag">VAZP / {role.label.toUpperCase()}</span><span className="role-image-index">0{roles.findIndex(r=>r.id===selected)+1}</span></div><div className="role-copy"><span className="role-icon"><Icon size={23}/></span><span className="section-index">MADE FOR YOUR SIDE OF THE LOOP</span><h3>{role.title}</h3><p>{role.copy}</p><ul>{role.points.map(p=><li key={p}><Check size={16}/>{p}</li>)}</ul><a href="https://vazp.in/" target="_blank" rel="noreferrer">Explore VAZP <ArrowUpRight size={17}/></a><small>Concept overview. Product features and availability may vary by launch phase.</small></div></div><div className="phone-showcase"><div className="phone-showcase-heading"><span className="section-index">IN YOUR HANDS</span><h3>THE APP, IN ACTION.</h3><p>Explore the illustrative journeys for each role.</p></div><AppShowcase/></div></section>;
}

function Kerala() {
  const districts=["Kasaragod","Kannur","Wayanad","Kozhikode","Malappuram","Palakkad","Thrissur","Ernakulam","Idukki","Kottayam","Alappuzha","Pathanamthitta","Kollam","Thiruvananthapuram"];
  return <section className="kerala-section" id="kerala"><div className="kerala-content section-wrap"><div className="kerala-copy"><span className="section-index">04 / ROOTED HERE</span><h2>LOCAL<br/>IS A <em>FEELING.</em></h2><p>Built around the spirit of Kerala — its neighbourhood stores, familiar faces and everyday connections. A local network with room to grow.</p><div className="coverage-disclaimer"><MapPin size={18}/><span><b>Kerala, district by district.</b><small>Reference map only. Active service coverage is still being confirmed.</small></span></div></div><div className="kerala-map-panel"><div className="map-panel-head"><b>KERALA / INDIA</b><span>14 DISTRICTS</span></div><img src={keralaMap} alt="Kerala map showing its 14 districts" loading="lazy"/><div className="district-tags">{districts.map((d,i)=><span key={d}><b>{String(i+1).padStart(2,"0")}</b>{d}</span>)}</div></div></div></section>;
}

function FAQ() {
 const [open,setOpen]=useState(0);
 return <section className="faq-section section-wrap"><div className="faq-title"><span className="section-index">A FEW THINGS, CLEARED UP</span><h2>GOOD TO<br/><em>KNOW.</em></h2></div><div className="faq-list">{faqs.map(([q,a],i)=><div className="faq-item" key={q}><button onClick={()=>setOpen(open===i?-1:i)} aria-expanded={open===i}><span>{q}</span><ChevronDown size={19}/></button>{open===i&&<p>{a}</p>}</div>)}</div></section>;
}

function Footer() {
 return <footer className="site-footer"><div className="footer-top section-wrap"><span className="footer-overline">THE NEIGHBOURHOOD IS JUST THE BEGINNING.</span><h2>LET'S MAKE<br/><em>LOCAL MOVE.</em></h2><a href="https://vazp.in/" target="_blank" rel="noreferrer">STEP INTO VAZP <ArrowUpRight size={20}/></a><div className="footer-graphic">V<span>.</span></div></div><div className="footer-bottom section-wrap"><a className="footer-logo" href="#home">vazp<span>®</span></a><span>LOCAL COMMERCE, RECONNECTED.</span><span>© {new Date().getFullYear()} VAZP</span><a href="#home">BACK TO TOP ↑</a></div></footer>;
}

export default function App(){return <main className="commerce-site"><Header/><Hero/><Marquee/><Discover/><Flow/><Apps/><Kerala/><FAQ/><Footer/></main>;}
