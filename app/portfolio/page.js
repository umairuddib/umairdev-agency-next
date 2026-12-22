
export default function Page(){const items=[['Ember Slice','3D restaurant demo','https://ember-slice-3d.netlify.app/'],['Lumen Dental','3D clinic demo','https://lumen-dental-3d.netlify.app/'],['VIPER','3D fighter jet experience','https://umairuddib-viper.netlify.app/'],['Portfolio','3D developer portfolio','https://umairuddib-portfolio.netlify.app/']];
return <main className="page"><div className="kicker">PORTFOLIO</div><h1>Test The Demos</h1><p className="muted">These are demos. Your final website will be built for your business, even better.</p>
<div className="grid">{items.map(([t,d,u])=><a className="card" key={t} href={u} target="_blank" rel="noopener noreferrer"><h3>{t}</h3><p>{d}</p><span className="more">Open live demo →</span></a>)}</div></main>}
