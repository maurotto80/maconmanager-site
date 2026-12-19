import type { ReactNode } from 'react';
import SiteHeader from './SiteHeader';
import CommercialFooter from './CommercialFooter';
export default function LegalPage({title,children}:{title:string;children:ReactNode}){return <div className="mm-site"><SiteHeader/><main className="mm-shell"><section className="mm-hero"><h1>{title}</h1></section><article className="mm-section mm-card mm-legal">{children}</article></main><CommercialFooter/></div>}
