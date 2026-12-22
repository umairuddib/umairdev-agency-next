
import Link from 'next/link';
export default function Page(){return <main className="page"><div className="kicker">SERVICE</div><h1>Website Development</h1>
<p className="sub" style={{margin:0}}>VIP 3D business websites that turn visitors into customers.</p><section className="section" style={{paddingLeft:0}}>
<p className="muted">Business websites, landing pages, e-commerce stores, booking systems and 3D scroll-driven experiences built with React and Next.js.</p><div className="grid">
{['Clear scope before work starts','Premium VIP design direction','Mobile-first and fast','Quality checked before delivery'].map(x=><div className="card" key={x}><h3>{x}</h3><p>Included in every project.</p></div>)}
</div><Link className="btn" href="/contact">Request This Service</Link></section></main>}
