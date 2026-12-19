import Link from 'next/link';
import { legal } from '@/config/legal';
import { commercial } from '@/config/site';
export default function CommercialFooter(){return <footer className="mm-footer"><div className="mm-actions"><Link href="/contatti">Contatti</Link><Link href="/demo">Richiedi una demo</Link><a href={`mailto:${commercial.email}`}>{commercial.email}</a><a href={`tel:${commercial.phone}`}>{commercial.phoneLabel}</a></div><div className="mm-actions"><Link href="/faq">FAQ</Link><Link href="/privacy">Privacy Policy</Link><Link href="/cookie-policy">Cookie Policy</Link></div><p>{legal.owner} · P. IVA {legal.vat} · {legal.address}</p><p>© {new Date().getFullYear()} {commercial.company} · MaconManager</p></footer>}
