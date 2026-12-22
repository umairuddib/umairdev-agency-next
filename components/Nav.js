'use client';import Link from 'next/link';import {useState} from 'react';
const LINKS=[['/services','Services'],['/portfolio','Portfolio'],['/team','AI Team'],['/about','About'],['/contact','Contact']];
export default function Nav(){
  const [open,setOpen]=useState(false);
  return <nav className="nav">
    <Link className="logo" href="/" onClick={()=>setOpen(false)}>UMAIR<span>DEV</span> AGENCY</Link>
    <button className="hamburger" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?'✕':'☰'}</button>
    <div className={`links${open?' open':''}`}>
      {LINKS.map(([href,label])=><Link key={href} href={href} onClick={()=>setOpen(false)}>{label}</Link>)}
    </div>
  </nav>;
}
