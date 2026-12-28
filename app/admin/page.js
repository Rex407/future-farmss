'use client';import {useEffect,useState} from 'react';import Link from 'next/link';
export default function Page(){const [pw,setPw]=useState('');const [loggedIn,setLoggedIn]=useState(false);const [msg,setMsg]=useState('');const [works,setWorks]=useState([]);const [editId,setEditId]=useState(null);
const empty={title:'',description:'',date:'',category:'Farmer Training',image:''};const [f,setF]=useState(empty);
useEffect(()=>{const s=sessionStorage.getItem('ff_admin_pw');if(s){setPw(s);setLoggedIn(true)}},[]);
useEffect(()=>{if(loggedIn)load()},[loggedIn]);
async function load(){const r=await fetch('/api/works');const d=await r.json().catch(()=>[]);setWorks(Array.isArray(d)?d:[])}
async function login(e){e.preventDefault();const r=await fetch('/api/admin/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password:pw})});const d=await r.json().catch(()=>({}));if(r.ok){sessionStorage.setItem('ff_admin_pw',pw);setLoggedIn(true);setMsg('')}else setMsg(d.error||'Login failed')}
function logout(){sessionStorage.removeItem('ff_admin_pw');setPw('');setLoggedIn(false);setMsg('Logged out')}
function pick(e){const file=e.target.files[0];if(!file)return;const img=new Image();img.onload=()=>{const scale=Math.min(1,1200/img.width);const c=document.createElement('canvas');c.width=img.width*scale;c.height=img.height*scale;c.getContext('2d').drawImage(img,0,0,c.width,c.height);setF(prev=>({...prev,image:c.toDataURL('image/jpeg',0.82)}))};img.src=URL.createObjectURL(file)}
async function save(e){e.preventDefault();if(!f.image){setMsg('Choose a photo first');return}
const url='/api/works';const method=editId?'PATCH':'POST';const body=editId?{...f,id:editId,district:''}:{...f,district:''};
const r=await fetch(url,{method,headers:{'Content-Type':'application/json','x-admin-password':pw},body:JSON.stringify(body)});const d=await r.json().catch(()=>({}));
if(r.ok){setMsg(editId?'Updated successfully':'Saved to Our Work (Neon)');setF(empty);setEditId(null);load()}else setMsg('Failed: '+(d.error||r.status))}
function startEdit(w){setEditId(w.id);setF({title:w.title||'',description:w.description||'',date:w.date||'',category:w.category||'Farmer Training',image:w.image||''});window.scrollTo({top:0,behavior:'smooth'})}
async function remove(id){if(!confirm('Delete this photo?'))return;const r=await fetch('/api/works?id='+id,{method:'DELETE',headers:{'x-admin-password':pw}});if(r.ok){setMsg('Deleted');load()}else setMsg('Delete failed')}
if(!loggedIn)return(<div className="page"><div className="breadcrumb"><Link href="/">Home</Link> / Admin</div><h1>Admin Login</h1><p className="page-intro">Login to manage Our Work photos.</p><div className="enquiry" style={{maxWidth:460}}><h3 style={{fontSize:24}}>🌱 Welcome back</h3><p style={{color:'#bbf7d0'}}>Future Farms Agriculture Consultancy Firm</p><form onSubmit={login}><label>Admin password<input type="password" value={pw} onChange={e=>setPw(e.target.value)} required/></label><button className="btn" style={{width:'100%'}}>Login</button><p>{msg}</p></form></div><Link className="back-home" href="/">← Back to Home</Link></div>);
return(<div className="page"><div className="breadcrumb"><Link href="/">Home</Link> / Admin</div>
<div style={{display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap'}}><h1>{editId?'Edit Photo':'Admin — Upload Photo'}</h1><p className="page-intro">Choose <b>Hero Image</b> category for Home page hero slideshow. Other categories go to Our Work.</p><button className="btn light" onClick={logout}>Logout</button></div>
<div className="card" style={{maxWidth:720}}><form onSubmit={save}>
<label>Title<input value={f.title} onChange={e=>setF({...f,title:e.target.value})} required/></label>
<label>Description<textarea value={f.description} onChange={e=>setF({...f,description:e.target.value})}/></label>
<label>Date<input placeholder="March 2026" value={f.date} onChange={e=>setF({...f,date:e.target.value})}/></label>
<label>Category<select value={f.category} onChange={e=>setF({...f,category:e.target.value})}><option>Farmer Training</option><option>Field Visits & Advisory</option><option>Cooperatives</option><option>Research & Surveys</option><option>Agroforestry</option><option>Hero Image</option></select></label>
<label>Photo<input type="file" accept="image/*" onChange={pick}/></label>
{f.image&&<img src={f.image} style={{width:280,borderRadius:16,marginBottom:12}}/>}<br/>
<button className="btn">{editId?'Update Photo':'Save to Our Work'}</button>
{editId&&<button type="button" className="btn light" style={{marginLeft:8}} onClick={()=>{setEditId(null);setF(empty)}}>Cancel Edit</button>}
<p>{msg}</p></form></div>
<h2 style={{fontFamily:'Georgia,serif',marginTop:36}}>Uploaded Photos ({works.length})</h2>
<div className="work-grid">{works.map(w=>(<div className="work-card" key={w.id}>{w.image&&<img src={w.image} style={{width:'100%',height:170,objectFit:'cover'}}/>}<div className="work-body"><h3>{w.title}</h3><p style={{color:'#64748b',fontSize:14}}>{w.description}</p><p style={{fontSize:13}}>📅 {w.date} · {w.category}</p><div className="card-actions"><button className="btn-outline" onClick={()=>startEdit(w)}>✏️ Edit</button><button className="btn-outline" style={{color:'#dc2626',borderColor:'#dc2626'}} onClick={()=>remove(w.id)}>🗑 Delete</button></div></div></div>))}</div>
</div>)}
