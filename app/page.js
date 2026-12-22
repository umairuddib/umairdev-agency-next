
import Link from 'next/link'; import Cards from '../components/Cards';
export default function Home(){return <main>
<section className="hero"><div><div className="kicker">ONE MINI COMPANY • COMPLETE DIGITAL TEAM</div>
<div className="cube-wrap"><div className="cube">{['U','3D','VIP','WEB','AI','GO'].map(x=><div className="face" key={x}>{x}</div>)}</div></div>
<h1>We Build Brands<br/>That <em>Attract</em> Customers</h1>
<p className="sub">VIP 3D websites, logos, thumbnails, videos and social media for restaurants, clinics, gyms, salons and shops.</p>
<Link className="btn" href="/contact">Start Your Project</Link><Link className="btn ghost" href="/portfolio">Test Live Demos</Link></div></section>
<section className="section"><h2>Every service. Its own page.</h2><p className="muted">Choose a service to see exactly what you get.</p><Cards/></section>
<section className="section"><h2>How it works</h2><div className="grid">
{['Tell us your requirement','We fix the scope and show a demo','You approve, we build','Quality check before delivery'].map((x,i)=><div className="card" key={x}><h3>Step {i+1}</h3><p>{x}</p></div>)}
</div></section></main>}
