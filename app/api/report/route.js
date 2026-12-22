import {NextResponse} from 'next/server';
import {readLeads} from '../../../lib/store';
import {isAuthed} from '../../../lib/auth';
export async function GET(){
  if(!(await isAuthed()))return NextResponse.json({error:'Unauthorized'},{status:401});
  try{
    const leads=readLeads();const today=new Date().toISOString().slice(0,10);
    return NextResponse.json({date:today,todayLeads:leads.filter(l=>l.date===today).length,totalLeads:leads.length,leads:leads.slice(-20).reverse()});
  }catch{return NextResponse.json({error:'Report unavailable'},{status:503})}
}
