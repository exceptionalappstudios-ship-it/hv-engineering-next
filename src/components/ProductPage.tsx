import { PRODUCTS, FAMILIES, getProduct } from '../data/products';
import Arrow from './Arrow';
import { asset } from '../lib/asset';

import { useEffect } from 'react';

export default function ProductPage({ slug }: { slug: string }) {
  const p = getProduct(slug)!;
  useEffect(() => { document.title = `${p.name} | HV Engineering`; window.scrollTo(0, 0); return () => { document.title = 'HV Engineering'; }; }, [p]);
  const related = PRODUCTS.filter((r) => r.family === p.family && r.slug !== p.slug).slice(0, 3);
  const i = PRODUCTS.indexOf(p);
  return (
    <main className="pd light">
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb"><a href="#top">Home</a><span>/</span><a href="#products">Products</a><span>/</span><span>{String(i + 1).padStart(2, '0')} / {PRODUCTS.length}</span></nav>
        <div className="top">
          <div className="img"><img src={asset(`/img/products/${p.slug}.webp`)} alt={p.name} /></div>
          <div>
            <p className="eyebrow">{FAMILIES[p.family]}</p>
            <h1>{p.name}</h1>
            <p className="lede">{p.blurb}</p>
            <div className="specs">{p.specs.map(([k, v]) => <div key={k}><b>{k}</b>{v}</div>)}</div>
            <p className="eyebrow" style={{ marginBottom: 12 }}>Typical applications</p>
            <ul className="uses">{p.uses.map((u) => <li key={u}>{u}</li>)}</ul>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a className="btn btn-primary" href="#contact">Request a quote <Arrow /></a>
              <a className="btn btn-ghost" href="#products">All products</a>
            </div>
            <p className="note">Typical ranges. Final specification is engineered per project after a site visit.</p>
          </div>
        </div>
        {related.length > 0 && (
          <div className="related">
            <p className="eyebrow">More {FAMILIES[p.family].toLowerCase()}</p>
            <h2>Often specified together.</h2>
            <div className="rgrid">
              {related.map((r) => <a key={r.slug} className="rcard" href={`#${r.slug}`}><img src={asset(`/img/products/${r.slug}.webp`)} alt={r.name} /><span>{r.name}</span></a>)}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
