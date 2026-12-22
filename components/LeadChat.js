'use client';
import {useEffect,useRef,useState} from 'react';

const STEPS=[
 {key:'service',q:'Hi! I can help you plan your project in under a minute. Which service do you need?',
  options:['Website Development','Lead Generation Agent','Web & App Development','Logo & Brand Design']},
 {key:'businessType',q:'What type of business do you have?',
  options:['Restaurant / Cafe','Clinic / Dental','Gym / Fitness','Salon / Spa','Shop / E-commerce','Other']},
 {key:'need',q:'Do you need a brand-new website, or a redesign of your current one?',
  options:['New website','Redesign current website','Not sure yet']},
 {key:'pages',q:'How many pages do you think you need?',
  options:['1-5 pages','6-10 pages','10+ pages','Not sure yet']},
 {key:'features',q:'Which features matter most? Pick the closest one.',
  options:['Online booking','Online payments','WhatsApp chat button','Photo gallery / menu','Just information pages']},
 {key:'timeline',q:'When would you like to launch?',
  options:['As soon as possible','Within 2-4 weeks','1-2 months','Just exploring']},
 {key:'businessName',q:'Great. What is your business name?',input:'Business name',max:150},
 {key:'name',q:'And what is your name?',input:'Your name',max:100},
 {key:'contact',q:'Where can we reach you? Share your email or WhatsApp number.',input:'Email or WhatsApp number',max:150},
 {key:'consent',q:'May we contact you about this project?',options:['Yes, contact me','No, thanks']},
];

function validContact(v){
 const s=String(v||'').trim();
 if(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s))return true;
 const digits=s.replace(/[^\d]/g,'');
 return /^\+?[\d\s\-()]+$/.test(s)&&digits.length>=7&&digits.length<=15;
}

export default function LeadChat(){
 const [open,setOpen]=useState(false);
 const [step,setStep]=useState(0);
 const [answers,setAnswers]=useState({});
 const [draft,setDraft]=useState('');
 const [state,setState]=useState('chat'); // chat | sending | done | error
 const [error,setError]=useState('');
 const [voiceOn,setVoiceOn]=useState(false);
 const [listening,setListening]=useState(false);
 const [voiceNote,setVoiceNote]=useState('');
 const bodyRef=useRef(null);
 const recogRef=useRef(null);
 const voiceSupported=typeof window!=='undefined'&&('speechSynthesis' in window);
 const listenSupported=typeof window!=='undefined'&&Boolean(window.SpeechRecognition||window.webkitSpeechRecognition);
 const current=STEPS[step];
 const done=step>=STEPS.length;

 useEffect(()=>{bodyRef.current?.scrollTo({top:bodyRef.current.scrollHeight,behavior:'smooth'})},[step,open,state]);

 function speak(text){
   if(!voiceSupported)return;
   window.speechSynthesis.cancel();
   const u=new SpeechSynthesisUtterance(text);
   u.lang='en-US';u.rate=1;
   window.speechSynthesis.speak(u);
 }
 // Speak each new question when voice mode is on
 useEffect(()=>{
   if(open&&voiceOn&&!done&&state==='chat')speak(current.q);
   if(open&&voiceOn&&state==='done')speak('Thank you! Your request is saved. Our team will review it and reply soon.');
   // eslint-disable-next-line react-hooks/exhaustive-deps
 },[step,open,voiceOn,state]);
 useEffect(()=>{if(!open){window.speechSynthesis?.cancel();recogRef.current?.stop();setListening(false)}},[open]);

 function matchOption(text){
   const said=text.toLowerCase();
   return current.options?.find(o=>{
     const words=o.toLowerCase().split(/[^a-z0-9]+/).filter(w=>w.length>2);
     return said.includes(o.toLowerCase())||words.some(w=>said.includes(w));
   });
 }
 function listen(){
   if(!listenSupported){setVoiceNote('Voice input is not supported in this browser. Please tap an option or type.');return;}
   const Recog=window.SpeechRecognition||window.webkitSpeechRecognition;
   const r=new Recog();recogRef.current=r;
   r.lang='en-US';r.interimResults=false;r.maxAlternatives=1;
   setListening(true);setVoiceNote('Listening... speak now.');
   r.onresult=e=>{
     const text=e.results[0][0].transcript.trim();
     setListening(false);setVoiceNote('');
     if(current.options){
       const hit=matchOption(text);
       if(hit)answer(hit);
       else setVoiceNote(`I heard "${text}". Please tap one of the options.`);
     }else answer(text);
   };
   r.onerror=e=>{
     setListening(false);
     setVoiceNote(e.error==='not-allowed'
       ?'Microphone permission was blocked. Please allow the mic, or type your answer.'
       :'Could not hear that. Please try again, or type your answer.');
   };
   r.onend=()=>setListening(false);
   try{r.start()}catch{setListening(false)}
 }

 async function finish(all){
   if(all.consent!=='Yes, contact me'){setState('done');return;}
   setState('sending');
   const message=[
     `Service: ${all.service}`,
     `Business name: ${all.businessName}`,
     `Business type: ${all.businessType}`,
     `Need: ${all.need}`,
     `Pages: ${all.pages}`,
     `Top feature: ${all.features}`,
     `Timeline: ${all.timeline}`,
     'Source: Website lead chat',
   ].join('\n');
   try{
     const r=await fetch('/api/leads',{method:'POST',headers:{'Content-Type':'application/json'},
       body:JSON.stringify({name:all.name,business:all.businessName||all.businessType,contact:all.contact,
         service:all.service||'Website Development',message,website:''})});
     if(!r.ok){const d=await r.json().catch(()=>({}));throw new Error(d.error||'Could not save your request.')}
     setState('done');
   }catch(e){setError(e.message||'Something went wrong.');setState('error');}
 }

 function answer(value){
   const v=String(value||'').trim();
   if(!v)return;
   if(current.key==='contact'&&!validContact(v)){
     setVoiceNote('That contact does not look complete. Please enter a full email, like name@example.com, or a WhatsApp number with country code.');
     return;
   }
   setVoiceNote('');
   const all={...answers,[current.key]:v};
   setAnswers(all);setDraft('');
   if(step+1>=STEPS.length){setStep(step+1);finish(all);}
   else setStep(step+1);
 }
 function restart(){setStep(0);setAnswers({});setDraft('');setState('chat');setError('');}

 return <>
  <button className="lead-fab" aria-label={open?'Close chat':'Chat with us'} aria-expanded={open}
    onClick={()=>setOpen(!open)}>{open?'✕':'💬'}</button>
  {open&&<div className="lead-panel" role="dialog" aria-label="Project chat">
   <div className="lead-head"><div><b>UmairDev Assistant</b><span>Plan your website in 1 minute</span></div>
    <div>
     <button aria-label={voiceOn?'Turn voice off':'Turn voice on'} aria-pressed={voiceOn}
       title={voiceSupported?'Voice questions':'Voice not supported in this browser'}
       onClick={()=>{const next=!voiceOn;setVoiceOn(next);
         if(next&&!voiceSupported)setVoiceNote('Voice is not supported in this browser. Text chat still works.');
         if(!next)window.speechSynthesis?.cancel();}}>{voiceOn?'🔊':'🔇'}</button>
     <button aria-label="Close chat" onClick={()=>setOpen(false)}>✕</button>
    </div></div>
   <div className="lead-progress"><div style={{width:`${Math.min(100,(step/STEPS.length)*100)}%`}}/></div>
   <div className="lead-body" ref={bodyRef}>
    {STEPS.slice(0,Math.min(step+1,STEPS.length)).map((s,i)=>(
      <div key={s.key}>
        <div className="lead-msg bot">{s.q}</div>
        {answers[s.key]&&<div className="lead-msg me">{answers[s.key]}</div>}
      </div>))}
    {state==='sending'&&<div className="lead-msg bot">Saving your request...</div>}
    {state==='done'&&<div className="lead-msg bot">{answers.consent==='Yes, contact me'
      ?'Thank you! Your request is saved. Our team will review it and reply soon.'
      :'No problem. Thanks for chatting — you can reach us anytime from the Contact page.'}</div>}
    {state==='error'&&<div className="lead-msg bot" role="alert">{error} Please try again, or use the Contact page.</div>}
   </div>
   {voiceNote&&<div className="lead-voicenote" role="status">{voiceNote}</div>}
   {!done&&<div className="lead-voicebar">
     <button type="button" className={listening?'listening':''} onClick={listen} disabled={listening}>
       {listening?'● Listening...':'🎤 Answer by voice'}</button>
     {voiceOn&&<button type="button" onClick={()=>speak(current.q)}>↻ Hear question again</button>}
   </div>}
   {!done&&current.options&&<div className="lead-options">
     {current.options.map(o=><button key={o} onClick={()=>answer(o)}>{o}</button>)}
   </div>}
   {!done&&current.input&&<form className="lead-input" onSubmit={e=>{e.preventDefault();answer(draft)}}>
     <input aria-label={current.q} placeholder={current.input} maxLength={current.max}
       value={draft} onChange={e=>setDraft(e.target.value)} required autoFocus/>
     <button type="submit">Send</button>
   </form>}
   {(done||state==='error')&&<div className="lead-options">
     {state==='error'&&<button onClick={()=>finish(answers)}>Try again</button>}
     <button onClick={restart}>Start over</button>
   </div>}
  </div>}
 </>;
}
