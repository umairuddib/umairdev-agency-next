import {isAuthed,passwordConfigured} from '../../lib/auth';
import {readLeads} from '../../lib/store';
import LoginForm from '../../components/LoginForm';
import LogoutButton from '../../components/LogoutButton';
import DeleteLeadButton from '../../components/DeleteLeadButton';
export const dynamic='force-dynamic';
export const metadata={title:'Private Report — UmairDev Agency',robots:{index:false,follow:false}};
export default async function Page(){
  if(!(await isAuthed())){
    return <main className="page"><div className="kicker">PRIVATE</div><h1>Owner Login</h1>
    <p className="muted">{passwordConfigured()?'This report is private. Login to continue.':'Dashboard login is not configured yet. Set the DASHBOARD_PASSWORD environment variable on the server.'}</p>
    <LoginForm/></main>;
  }
  let leads,error='';
  try{leads=readLeads()}catch{error='Could not read the leads store. Numbers are unavailable right now — this is an error, not zero leads.'}
  if(error)return <main className="page"><div className="kicker">PRIVATE REPORT</div><h1>Daily Client Report</h1><p role="alert">{error}</p><LogoutButton/></main>;
  const today=new Date().toISOString().slice(0,10);
  const todayLeads=leads.filter(l=>l.date===today).length;
  const latest=leads.slice(-20).reverse();
  return <main className="page"><div className="kicker">PRIVATE REPORT</div><h1>Daily Client Report</h1>
  <div className="grid"><div className="card"><h3>{todayLeads}</h3><p>New leads today</p></div>
  <div className="card"><h3>{leads.length}</h3><p>Total leads saved</p></div>
  <div className="card"><h3>Excel</h3><p>Daily report file is kept private with the project, outside the public website.</p></div></div>
  <section className="section" style={{paddingLeft:0}}><h2>Latest Leads</h2>
  {latest.length===0?<p className="muted">No leads saved yet.</p>:
  <table><thead><tr><th>Date</th><th>Name</th><th>Business Email / Contact</th><th>Business</th><th>Service</th><th>Message</th><th>Status</th><th>Action</th></tr></thead>
  <tbody>{latest.map((l,i)=><tr key={i}><td>{l.date}</td><td>{l.name}</td><td>{l.contact}</td><td>{l.business}</td><td>{l.service}</td><td>{l.message}</td><td>{l.status}</td><td><DeleteLeadButton createdAt={l.createdAt}/></td></tr>)}</tbody></table>}
  </section><LogoutButton/></main>;
}
