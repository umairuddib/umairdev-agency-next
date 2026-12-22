'use client';import {useState} from 'react';import {useRouter} from 'next/navigation';
export default function LoginForm(){
  const [msg,setMsg]=useState('');const [loading,setLoading]=useState(false);const router=useRouter();
  async function submit(e){e.preventDefault();setLoading(true);setMsg('');
    const password=new FormData(e.target).get('password');
    try{const r=await fetch('/api/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password})});
      if(r.ok){router.refresh()}else{const d=await r.json().catch(()=>({}));setMsg(d.error||'Login failed')}}
    catch{setMsg('Login failed. Please try again.')}finally{setLoading(false)}}
  return <form onSubmit={submit}>
    <label htmlFor="password">Dashboard password</label>
    <input id="password" name="password" type="password" autoComplete="current-password" required/>
    <button disabled={loading}>{loading?'Checking...':'Login'}</button>
    {msg&&<p className="muted" role="alert">{msg}</p>}
  </form>;
}
