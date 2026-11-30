import Link from 'next/link';
export function SectionHeading({ eyebrow, title, accent, description, href, linkText = 'Explore all trips' }: { eyebrow?: string; title: string; accent?: string; description?: string; href?: string; linkText?: string }) {
  return <div className="section-heading"><div>{eyebrow && <span className="eyebrow">{eyebrow}</span>}<h2>{title} {accent && <span>{accent}</span>}</h2>{description && <p>{description}</p>}</div>{href && <Link href={href} className="text-link">{linkText}</Link>}</div>;
}
