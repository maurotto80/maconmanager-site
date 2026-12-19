import type { Metadata } from 'next';
import SolutionPage from '@/components/SolutionPage';
export const metadata: Metadata = {title:"Dai vita ai tuoi campi.",description:"Organizza tornei e campionati valorizzando le strutture sportive.",alternates:{canonical:'/centri-sportivi'}};
export default function Page(){return <SolutionPage path="/centri-sportivi"/>}
