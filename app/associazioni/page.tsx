import type { Metadata } from 'next';
import SolutionPage from '@/components/SolutionPage';
export const metadata: Metadata = {title:"Lo sport associativo, più organizzato.",description:"Una piattaforma per le competizioni di ASD, SSD ed enti sportivi.",alternates:{canonical:'/associazioni'}};
export default function Page(){return <SolutionPage path="/associazioni"/>}
