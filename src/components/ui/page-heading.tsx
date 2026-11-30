import Link from 'next/link';
import { Reveal } from './motion';
export function PageHeading({ eyebrow, title, accent, description }: { eyebrow: string; title: string; accent?: string; description: string }) {
  return <div className="page-heading"><div className="container"><div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><span>{eyebrow}</span></div><Reveal><span className="eyebrow">{eyebrow}</span><h1>{title} <span>{accent}</span></h1><p>{description}</p></Reveal><div className="heading-orbit"/></div></div>;
}
