import type { Metadata } from 'next';
import SolutionPage from '@/components/SolutionPage';
export const metadata: Metadata = {title:"La tua competizione. La tua identità.",description:"Progetti su misura per organizzazioni che desiderano una piattaforma dedicata.",alternates:{canonical:'/personalizzazione'}};
export default function Page(){return <SolutionPage path="/personalizzazione"/>}
