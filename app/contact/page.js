'use client'; import {useState} from 'react'; import {services} from '../../lib/data';
export default function Page(){
  const [msg,setMsg]=useState('');const [loading,setLoading]=useState(false);
  async function submit(e){e.preventDefault();setLoading(true);setMsg('');
    const form=e.target;const data=Object.fromEntries(new FormData(form));
    try{
      const r=await fetch('/api/leads',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
      if(r.ok){setMsg('Thank you. Your request has been saved. We will reply soon.');form.reset()}
      else{const d=await r.json().catch(()=>({}));setMsg(d.error||'Something went wrong. Please try again.')}
    }catch{setMsg('Something went wrong. Please try again.')}
    finally{setLoading(false)}}
  return <main className="page"><div className="kicker">CONTACT</div><h1>Start Your Project</h1>
  <form onSubmit={submit}>
    <label htmlFor="name">Your name</label><input id="name" name="name" maxLength={100} required/>
    <label htmlFor="business">Business name</label><input id="business" name="business" maxLength={150}/>
    <label htmlFor="contact">Email or Instagram handle</label><input id="contact" name="contact" maxLength={150} required/>
    <label htmlFor="service">Service</label>
    <select id="service" name="service">{services.map(s=><option key={s.slug} value={s.title}>{s.title}</option>)}</select>
    <label htmlFor="message">What do you need?</label><textarea id="message" name="message" rows="5" maxLength={2000} required/>
    <input name="website" tabIndex={-1} autoComplete="off" style={{display:'none'}} aria-hidden="true"/>
    <button disabled={loading}>{loading?'Sending...':'Send Request'}</button>
  </form>
  {msg&&<p className="muted" role="status">{msg}</p>}
  <p className="muted">Instagram / Threads: @umairdev.pk</p></main>;
}
