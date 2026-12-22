
import './globals.css'; import Nav from '../components/Nav'; import LeadChat from '../components/LeadChat';
export const metadata={title:'UmairDev Agency',description:'Website, logo, thumbnail, video and social media agency.'};
export default function Layout({children}){return <html lang="en"><body>
<Nav/>
{children}<LeadChat/><footer><span>UmairDev Agency</span><span>Instagram / Threads @umairdev.pk</span><span>Karachi, Pakistan</span></footer></body></html>}
