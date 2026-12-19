import type { Metadata } from 'next';
import FeaturePage from '@/components/FeaturePage';
import DemoForm from '@/components/DemoForm';
export const metadata:Metadata={title:'Richiedi una demo',description:'Richiedi una dimostrazione personalizzata di MaconManager.',alternates:{canonical:'https://www.maconmanager.com/demo'}};
export default function Page(){return <FeaturePage title="La tua prossima competizione inizia qui." subtitle="Raccontaci il tuo progetto e scopri le funzionalità di MaconManager." kicker="DEMO PERSONALIZZATA" path="/demo"><section className="mm-section mm-card"><h2>Richiedi una dimostrazione</h2><DemoForm/></section></FeaturePage>}
