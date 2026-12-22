import crypto from 'crypto';
import {cookies} from 'next/headers';
const COOKIE='umairdev_admin';
function secret(){return process.env.SESSION_SECRET||process.env.DASHBOARD_PASSWORD||''}
export function passwordConfigured(){return Boolean(process.env.DASHBOARD_PASSWORD)}
export function checkPassword(input){
  const expected=process.env.DASHBOARD_PASSWORD||'';
  if(!expected||typeof input!=='string')return false;
  const a=Buffer.from(input),b=Buffer.from(expected);
  return a.length===b.length&&crypto.timingSafeEqual(a,b);
}
export function makeToken(){
  const exp=Date.now()+1000*60*60*8;
  const payload=String(exp);
  const sig=crypto.createHmac('sha256',secret()).update(payload).digest('hex');
  return `${payload}.${sig}`;
}
export function validToken(token){
  if(!token||!secret())return false;
  const [payload,sig]=String(token).split('.');
  if(!payload||!sig||Number(payload)<Date.now())return false;
  const expected=crypto.createHmac('sha256',secret()).update(payload).digest('hex');
  const a=Buffer.from(sig),b=Buffer.from(expected);
  return a.length===b.length&&crypto.timingSafeEqual(a,b);
}
export async function isAuthed(){
  const c=await cookies();
  return validToken(c.get(COOKIE)?.value);
}
export {COOKIE};
