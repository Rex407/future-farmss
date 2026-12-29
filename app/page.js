'use client';import Link from 'next/link';import {useEffect,useState} from 'react';import {SERVICES} from '../lib/services';
const icons=['🌱','📈','📊','🤝','🎓','🗂️','🎯','🔗','🌳'];
export default function Page(){const [photos,setPhotos]=useState([]);const [i,setI]=useState(0);const [sel,setSel]=useState(null);
useEffect(()=>{fetch('/api/works').then(r=>r.json()).then(d=>{if(Array.isArray(d)){const all=d.filter(w=>w.image);const hero=all.filter(w=>w.category==='Hero Image');setPhotos(hero.length?hero:all)}}).catch(()=>{})},[]);
useEffect(()=>{if(photos.length<2)return;const t=setInterval(()=>setI(v=>(v+1)%photos.length),4500);return()=>clearInterval(t)},[photos]);
const bg=photos[i]?.image;
return(<main>
<section className="premium-hero" style={bg?{backgroundImage:`linear-gradient(rgba(20,83,45,.78),rgba(20,83,45,.65)),url(${bg})`}:{}}>
<div className="page"><span className="tag gold">● AGRICULTURE CONSULTANCY MALAWI</span>
<h1>Growing Malawi's<br/>Agriculture Future</h1>
<p>Expert agricultural consultancy, research, training and agribusiness solutions for farmers, cooperatives, NGOs and development partners.</p>
<p><Link className="btn" href="/services">Our Services</Link> <Link className="btn light" href="/contact">Talk to an Expert</Link></p>
<div className="stats premium-stats">{[['25,000+','Farmers Reached'],['120+','Projects Completed'],['20+','Districts Covered'],['40+','Partners']].map(([n,l])=>(<div className="stat" key={l}><b>{n}</b><span>{l}</span></div>))}</div>
</div></section>
<div className="page">
<section className="section"><span className="tag">ABOUT US</span><h2 className="section-title">A trusted partner in Malawi's agriculture</h2>
<p className="page-intro">Future Farms Agriculture Consultancy Firm provides practical, evidence-based support to farmers, cooperatives, NGOs, government and agribusinesses across Malawi.</p>
<div className="grid3">{[['🎯 Our Mission','To improve farm productivity, incomes and resilience through expert extension, research, training and agribusiness support.'],['👁️ Our Vision','A prosperous, climate-resilient Malawi where farmers and agribusinesses thrive.'],['💚 Core Values','Integrity, professionalism, practical field experience, partnership and measurable results.']].map(([t,d])=>(<div className="card" key={t}><h3>{t}</h3><p>{d}</p></div>))}</div></section>
<section className="section"><span className="tag">OUR SERVICES</span><h2 className="section-title">Nine service areas. One expert partner.</h2>
<div className="grid3">{SERVICES.map((s,idx)=>(<div className="card service-card" key={s.id}><div className="icon">{icons[idx]}</div><h3>{s.title}</h3><p>{s.sub}</p><button className="btn-outline" onClick={()=>setSel(s)}>Learn More →</button></div>))}</div></section>
<section className="section"><span className="tag">WHY CHOOSE FUTURE FARMS</span><h2 className="section-title">Why partners choose us</h2>
<div className="grid4">{[['👨‍🌾 Expert Team','Qualified agronomists, agribusiness and MEAL specialists.'],['🚜 Field Experience','Hands-on work with farmers in districts across Malawi.'],['📊 Data-Driven','Digital surveys, GIS and evidence for decisions.'],['🤝 Trusted by Partners','Professional delivery for NGOs, government and companies.']].map(([t,d])=>(<div className="card" key={t}><h3>{t}</h3><p>{d}</p></div>))}</div></section>
<section className="section"><span className="tag">WHO WE WORK WITH</span><div className="jump" style={{marginTop:14}}>{['Farmers','Cooperatives','NGOs','Government','Agribusiness Companies','Development Partners'].map(x=>(<a key={x} href="/who-we-work-with">{x}</a>))}</div></section>
<section className="section"><span className="tag">OUR PROCESS</span><h2 className="section-title">How we work</h2>
<div className="grid4">{[['1. Consultation','We listen and understand your needs.'],['2. Assessment','Field assessment and practical planning.'],['3. Implementation','Training, advisory and project delivery.'],['4. Monitoring & Reporting','MEAL, learning and clear reports.']].map(([t,d])=>(<div className="card" key={t}><h3>{t}</h3><p>{d}</p></div>))}</div></section>
<section className="section"><span className="tag">TESTIMONIALS</span><h2 className="section-title">What farmers and partners say</h2>
<div className="grid3">{[['“Future Farms training changed how we manage our maize and soil. Our yields have improved.”','Lead Farmer, Mangochi'],['“Professional survey team, clean data and a clear report, delivered on time.”','NGO Programme Manager, Lilongwe'],['“They strengthened our cooperative governance, records and market linkages.”','Cooperative Chairperson, Dowa']].map(([q,a])=>(<div className="card" key={a}><p>{q}</p><b>{a}</b></div>))}</div></section>
<div className="cta-box"><h3 style={{color:'#fff',fontSize:30}}>Need Agricultural Expertise? Let's Talk</h3><p>Tell us about your farm, cooperative or project.</p><Link className="btn" href="/contact">Request Consultation</Link> <a className="btn light" href="https://wa.me/265999123456">WhatsApp Us</a></div>
</div>
{sel&&(<div className="modal-bg" onClick={()=>setSel(null)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSel(null)}>✕</button><h2>{sel.title}</h2><p>{sel.sub}</p><ul className="check-list">{sel.items.map(x=>(<li key={x}>{x}</li>))}</ul><Link className="btn" href="/contact">Request This Service</Link></div></div>)}
</main>)}
