import type { Metadata } from 'next';
import SolutionPage from '@/components/SolutionPage';
export const metadata: Metadata = {title:"Organizza la competizione. Non la burocrazia.",description:"Dalle iscrizioni alle finali, gestisci il torneo in un unico ambiente.",alternates:{canonical:'/organizzatori'}};
export default function Page(){return <SolutionPage path="/organizzatori"/>}
