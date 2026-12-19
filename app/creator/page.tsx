import type { Metadata } from 'next';
import SolutionPage from '@/components/SolutionPage';
export const metadata: Metadata = {title:"La tua community. La tua competizione.",description:"Trasforma un evento sportivo in una competizione da seguire anche online.",alternates:{canonical:'/creator'}};
export default function Page(){return <SolutionPage path="/creator"/>}
