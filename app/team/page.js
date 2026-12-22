
import {agents} from '../../lib/data';
export default function Page(){return <main className="page"><div className="kicker">AI TEAM</div><h1>{agents.length} Specialist Agents</h1>
<p className="muted">One mini company. Every job has a specialist, a checker, and a manager.</p>
<div className="grid">{agents.map((a,i)=><div className="card" key={a}><h3>{String(i+1).padStart(2,'0')} — {a}</h3><p>Specialist role in the UmairDev Agency workflow.</p></div>)}</div></main>}
