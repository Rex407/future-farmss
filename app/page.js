'use client';import Link from 'next/link';import {useEffect,useState} from 'react';
export default function Page(){const [photos,setPhotos]=useState([]);const [i,setI]=useState(0);
useEffect(()=>{fetch('/api/works').then(r=>r.json()).then(d=>{if(Array.isArray(d)){const all=d.filter(w=>w.image);const hero=all.filter(w=>w.category==='Hero Image');setPhotos(hero.length?hero:all)}}).catch(()=>{})},[]);
useEffect(()=>{if(photos.length<2)return;const t=setInterval(()=>setI(v=>(v+1)%photos.length),4500);return()=>clearInterval(t)},[photos]);
return(<div className="page">
<section className="hero-grid"><div><span className="tag">● FUTURE FARMS AGRICULTURE CONSULTANCY FIRM</span>
<h1 className="hero-title">Practical advice.<br/>Stronger farms.<br/><span>Better livelihoods.</span></h1>
<p className="page-intro">Future Farms is an agriculture consultancy firm supporting farmers, cooperatives, NGOs and agribusinesses — from extension and training to research, project design and MEAL.</p>
<p><Link className="btn-dark" href="/services" style={{padding:'13px 20px'}}>Explore Services →</Link> <Link className="btn light" href="/contact">Request Support</Link></p>
<div className="stats"><div className="stat"><b>9</b>Service areas</div><div className="stat"><b>6</b>Partner groups</div><div className="stat"><b>4</b>Steps in our approach</div></div></div>
{photos.length?(
<div className="slideshow">{photos.map((p,idx)=>(<div key={idx} className={'slide '+(idx===i?'active':'')}><img src={p.image} alt={p.title}/><div className="slide-caption"><b>{p.title}</b><div style={{fontSize:13}}>📍 {p.district} · {p.category}</div></div></div>))}<div className="slide-dots">{photos.map((_,idx)=>(<span key={idx} className={idx===i?'active':''}/>))}</div></div>
):(
<div className="hero-panel"><div className="hero-card"><b>🌱 In the field, with you</b><p>Farmer training, demonstrations and advisory visits.</p></div><div className="hero-card dark"><b>Good Agricultural Practices</b><p>IPM, climate-smart and conservation agriculture.</p></div><div className="hero-card"><b>Research & MEAL</b><p>Surveys, monitoring and evidence for decisions.</p></div></div>
)}
</section>
<h2 style={{fontFamily:'Georgia,serif',fontSize:36}}>Start here</h2><p className="page-intro">Choose the page that matches what you need. Each one opens on its own, so you can focus on one thing at a time.</p>
<div className="start-grid">
<div className="card"><div className="icon">🌾</div><h3>Services</h3><p>Nine service areas, from extension and cooperative development to research, MEAL and agroforestry.</p><Link href="/services"><b>View all services →</b></Link></div>
<div className="card"><div className="icon">🤝</div><h3>Who We Work With</h3><p>Smallholder farmers, cooperatives, NGOs, government programmes, agribusinesses and development partners.</p><Link href="/who-we-work-with"><b>Meet our partners →</b></Link></div>
<div className="card"><div className="icon">✉️</div><h3>Contact</h3><p>Tell us about your farm, organisation or project and the service you need. We will follow up with next steps.</p><Link href="/contact"><b>Send an enquiry →</b></Link></div></div>
<section className="discipline"><div className="discipline-inner"><h2>A disciplined way of working</h2><p>Assess, Design, Implement, Monitor & Learn — no advice before we listen, and no activity without evidence.</p>
<div className="step-grid">{[['1','Assess','Understand farmers, organisations, markets and local conditions.'],['2','Design','Turn evidence into a practical plan with clear targets.'],['3','Implement','Support delivery in the field with training and supervision.'],['4','Monitor & Learn','Track progress, learn from evidence and adapt.']].map(([n,t,d])=>(<div className="step-card" key={n}><b>{n}</b><h3 style={{color:'#fff'}}>{t}</h3><p>{d}</p></div>))}</div>
<p style={{marginTop:22}}><Link className="btn light" href="/our-approach">Read our full approach →</Link></p></div></section>
</div>)}
