import type { Metadata } from 'next';
import FeaturePage from '@/components/FeaturePage';
import {features} from "@/config/site";
import Link from "next/link";
import ProductShowcase from "@/components/ProductShowcase";
export const metadata: Metadata = {title: 'Tutte le funzionalità', description: 'Ogni dettaglio della competizione, in un unico ambiente.', alternates: {canonical: '/funzionalita'}, openGraph: {title: 'Tutte le funzionalità', description: 'Ogni dettaglio della competizione, in un unico ambiente.', url: '/funzionalita', siteName: 'MaconManager', locale: 'it_IT', type: 'website'}};
export default function Page(){return <FeaturePage title={'Tutte le funzionalità'} subtitle={'Ogni dettaglio della competizione, in un unico ambiente.'} kicker={'IL GESTIONALE'} path="/funzionalita"><section className="mm-section mm-features">{features.map(([title,text],i)=><article className="mm-card feature" key={title}><span className="mm-kicker">MODULO {String(i+1).padStart(2,'0')}</span><h3>{title}</h3><p>{text}</p>{i===0&&<Link className="mm-button secondary mt-5" href="/gestione-fasi">Scopri le fasi ↗</Link>}{i===1&&<Link className="mm-button secondary mt-5" href="/calendar-wizard">Scopri il Wizard ↗</Link>}</article>)}</section><ProductShowcase/></FeaturePage>}
