
import Link from 'next/link'; import {services} from '../lib/data';
export default function Cards(){return <div className="grid">{services.map(s=><Link key={s.slug} href={`/services/${s.slug}`} className="card"><h3>{s.title}</h3><p>{s.tagline}</p><p>{s.desc}</p><span className="more">Open page →</span></Link>)}</div>}
