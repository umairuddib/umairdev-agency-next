import {NextResponse} from 'next/server';
import {addLead,readLeads,deleteLead} from '../../../lib/store';
import {isAuthed} from '../../../lib/auth';
import {rateLimit,clientKey} from '../../../lib/ratelimit';
import {services} from '../../../lib/data';
const ALLOWED=new Set([...services.map(s=>s.title),'Lead Generation Agent']);
function validContact(v){
  if(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))return true;
  const digits=v.replace(/[^\d]/g,'');
  return /^\+?[\d\s\-()]+$/.test(v)&&digits.length>=7&&digits.length<=15;
}
const LIMITS={name:100,business:150,contact:150,service:80,message:2000};
export async function GET(){
  if(!(await isAuthed()))return NextResponse.json({error:'Unauthorized'},{status:401});
  try{return NextResponse.json({leads:readLeads()})}
  catch{return NextResponse.json({error:'Leads store unavailable'},{status:503})}
}
export async function POST(req){
  if(!rateLimit('leads:'+clientKey(req),5))return NextResponse.json({error:'Too many requests. Please try again later.'},{status:429});
  let body;
  try{body=await req.json()}catch{return NextResponse.json({error:'Invalid JSON'},{status:400})}
  if(!body||typeof body!=='object'||Array.isArray(body))return NextResponse.json({error:'Invalid request body'},{status:400});
  if(body.website)return NextResponse.json({ok:true},{status:201}); // honeypot: silently drop bots
  const clean={};
  for(const field of Object.keys(LIMITS)){
    const v=body[field]??'';
    if(typeof v!=='string')return NextResponse.json({error:`${field} must be text`},{status:400});
    clean[field]=v.trim();
    if(clean[field].length>LIMITS[field])return NextResponse.json({error:`${field} is too long`},{status:400});
  }
  if(!clean.name||!clean.contact||!clean.message)return NextResponse.json({error:'Missing required fields'},{status:400});
  if(clean.service&&!ALLOWED.has(clean.service))return NextResponse.json({error:'Invalid service'},{status:400});
  if(!validContact(clean.contact))return NextResponse.json({error:'Please enter a full email or a WhatsApp number with country code'},{status:400});
  try{await addLead(clean)}
  catch{return NextResponse.json({error:'Could not save your request. Please try again later.'},{status:503})}
  return NextResponse.json({ok:true},{status:201}); // never echo private lead data back
}

export async function DELETE(req){if(!(await isAuthed()))return NextResponse.json({error:'Unauthorized'},{status:401});let body;try{body=await req.json()}catch{return NextResponse.json({error:'Invalid JSON'},{status:400})}if(!body?.createdAt)return NextResponse.json({error:'Missing createdAt'},{status:400});deleteLead(body.createdAt);return NextResponse.json({ok:true})}
