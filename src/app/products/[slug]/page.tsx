import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PRODUCTS, FAMILIES, getProduct } from '@/data/products';
import Arrow from '@/components/Arrow';
import { asset } from '@/lib/asset';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return PRODUCTS.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug);
  return p ? { title: p.name, description: p.blurb } : {};
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const related = PRODUCTS.filter((r) => r.family === p.family && r.slug !== p.slug).slice(0, 3);
  const i = PRODUCTS.indexOf(p);
  return (
    <main className="pd light">
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/#products">Products</Link><span>/</span><span>{String(i + 1).padStart(2, '0')} / {PRODUCTS.length}</span></nav>
        <div className="top">
          <div className="img"><Image src={asset(`/img/products/${p.slug}.webp`)} alt={p.name} fill priority sizes="(max-width:900px) 100vw, 700px" /></div>
          <div>
            <p className="eyebrow">{FAMILIES[p.family]}</p>
            <h1>{p.name}</h1>
            <p className="lede">{p.blurb}</p>
            <div className="specs">{p.specs.map(([k, v]) => <div key={k}><b>{k}</b>{v}</div>)}</div>
            <p className="eyebrow" style={{ marginBottom: 12 }}>Typical applications</p>
            <ul className="uses">{p.uses.map((u) => <li key={u}>{u}</li>)}</ul>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link className="btn btn-primary" href="/#contact">Request a quote <Arrow /></Link>
              <Link className="btn btn-ghost" href="/#products">All products</Link>
            </div>
            <p className="note">Typical ranges. Final specification is engineered per project after a site visit.</p>
          </div>
        </div>
        {related.length > 0 && (
          <div className="related">
            <p className="eyebrow">More {FAMILIES[p.family].toLowerCase()}</p>
            <h2>Often specified together.</h2>
            <div className="rgrid">
              {related.map((r) => <Link key={r.slug} className="rcard" href={`/products/${r.slug}`}><Image src={asset(`/img/products/${r.slug}.webp`)} alt={r.name} fill sizes="(max-width:560px) 100vw, 400px" /><span>{r.name}</span></Link>)}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
