import Link from 'next/link';
import { Compass } from 'lucide-react';
export default function NotFound() { return <div className="not-found container"><Compass size={80} strokeWidth={1}/><span className="eyebrow">A LITTLE OFF THE MAP · 404</span><h1>Getting lost is fun.<br/><span>Broken links? Less so.</span></h1><p>This page seems to have taken a different route.<br/>Let’s find you somewhere wonderful instead.</p><div><Link className="btn btn-primary" href="/packages">Explore adventures</Link><Link className="btn btn-outline" href="/">Back to home</Link></div></div>; }
