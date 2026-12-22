import fs from 'fs'; import path from 'path';
// Deploy note: serverless hosts (Netlify/Vercel) have a read-only/ephemeral filesystem,
// so data/leads.json alone is NOT reliable in production.
// Reliable option: set LEADS_WEBHOOK_URL to a private webhook (e.g. your own
// automation/database endpoint) - leads are sent there first.
// Without it, we try LEADS_FILE / data/leads.json, then /tmp as a last-resort
// ephemeral fallback (lost on redeploy/restart). If every store fails we throw,
// so the API returns an honest error instead of a fake success.
const file=process.env.LEADS_FILE||path.join(process.cwd(),'data','leads.json');
const tmpFile=path.join('/tmp','umairdev-leads.json');
function readFrom(f){
  if(!fs.existsSync(f))return null;
  const data=JSON.parse(fs.readFileSync(f,'utf8')); // corrupt file throws - caller shows error, not fake 0
  if(!Array.isArray(data))throw new Error('Leads store is corrupted');
  return data;
}
export function readLeads(){
  // Merge both stores: leads saved to /tmp (when the main file was read-only)
  // must not disappear just because data/leads.json also exists.
  const merged=[];const seen=new Set();
  for(const lead of [...(readFrom(file)??[]),...(readFrom(tmpFile)??[])]){
    const key=JSON.stringify([lead.createdAt||lead.date,lead.name,lead.contact,lead.message]);
    if(!seen.has(key)){seen.add(key);merged.push(lead)}
  }
  return merged;
}
function writeTo(f,leads){
  fs.mkdirSync(path.dirname(f),{recursive:true});
  const tmp=f+'.tmp';
  fs.writeFileSync(tmp,JSON.stringify(leads,null,2));
  fs.renameSync(tmp,f);
}
export async function addLead(lead){
  const item={...lead,date:new Date().toISOString().slice(0,10),createdAt:new Date().toISOString(),status:'New'};
  if(process.env.LEADS_WEBHOOK_URL){
    // secret goes in the payload too: Google Apps Script cannot read the
    // Authorization header, it checks data.secret (see GOOGLE-SHEET-LEADS-SETUP.md).
    const payload={...item,secret:process.env.LEADS_WEBHOOK_SECRET||''};
    const r=await fetch(process.env.LEADS_WEBHOOK_URL,{method:'POST',headers:{'Content-Type':'application/json',...(process.env.LEADS_WEBHOOK_SECRET?{Authorization:`Bearer ${process.env.LEADS_WEBHOOK_SECRET}`}:{})},body:JSON.stringify(payload)});
    if(!r.ok)throw new Error('Lead webhook failed');
    // Apps Script answers HTTP 200 even on a wrong secret, with {ok:false}.
    const result=await r.json().catch(()=>null);
    if(result&&result.ok===false)throw new Error('Lead webhook rejected the secret');
    try{const leads=readLeads();leads.push(item);writeTo(file,leads)}catch{try{const leads=readLeads();leads.push(item);writeTo(tmpFile,leads)}catch{}}
    return item;
  }
  const leads=readLeads(); leads.push(item);
  try{writeTo(file,leads)}catch{writeTo(tmpFile,leads)} // throws if /tmp also fails
  return item;
}

export function deleteLead(createdAt){for(const f of [file,tmpFile]){try{const leads=readFrom(f);if(leads)writeTo(f,leads.filter(l=>l.createdAt!==createdAt))}catch{}}}
