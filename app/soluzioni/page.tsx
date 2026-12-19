import type { Metadata } from 'next';
import FeaturePage from '@/components/FeaturePage';
import { solutions } from '@/config/solutions';
import Link from 'next/link';
export const metadata: Metadata={title:'Soluzioni per lo sport',description:'MaconManager per organizzatori, centri sportivi, associazioni e creator.',alternates:{canonical:'/soluzioni'}};
export default function Page(){return <FeaturePage title="Ogni competizione ha la sua identità." subtitle="Scopri la soluzione per il tuo progetto sportivo." kicker="SOLUZIONI" path="/soluzioni"><section className="mm-section mm-features">{solutions.map(s=><article className="mm-card" key={s.path}><h3>{s.label}</h3><p>{s.description}</p><Link className="mm-button secondary mt-5" href={s.path}>Scopri ↗</Link></article>)}</section></FeaturePage>}
