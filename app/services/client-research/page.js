
import Link from 'next/link';
export default function Page(){return <main className="page"><div className="kicker">SERVICE</div><h1>Client Research</h1>
<p className="sub" style={{margin:0}}>Find the right customers first.</p><section className="section" style={{paddingLeft:0}}>
<p className="muted">Research for small businesses that need a website or better online presence, using only public contact routes.</p><div className="grid">
{['Clear scope before work starts','Premium VIP design direction','Mobile-first and fast','Quality checked before delivery'].map(x=><div className="card" key={x}><h3>{x}</h3><p>Included in every project.</p></div>)}
</div><Link className="btn" href="/contact">Request This Service</Link></section></main>}
