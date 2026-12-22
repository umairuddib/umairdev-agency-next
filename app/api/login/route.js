import {NextResponse} from 'next/server';
import {checkPassword,makeToken,passwordConfigured,COOKIE} from '../../../lib/auth';
import {rateLimit,clientKey} from '../../../lib/ratelimit';
export async function POST(req){
  if(!passwordConfigured())return NextResponse.json({error:'Dashboard login is not configured yet.'},{status:503});
  if(!rateLimit('login:'+clientKey(req),5))return NextResponse.json({error:'Too many attempts. Try again later.'},{status:429});
  let body;try{body=await req.json()}catch{return NextResponse.json({error:'Invalid JSON'},{status:400})}
  if(!checkPassword(body?.password))return NextResponse.json({error:'Wrong password'},{status:401});
  const res=NextResponse.json({ok:true});
  res.cookies.set(COOKIE,makeToken(),{httpOnly:true,sameSite:'lax',secure:process.env.NODE_ENV==='production',path:'/',maxAge:60*60*8});
  return res;
}
export async function DELETE(){
  const res=NextResponse.json({ok:true});
  res.cookies.set(COOKIE,'',{httpOnly:true,path:'/',maxAge:0});
  return res;
}
