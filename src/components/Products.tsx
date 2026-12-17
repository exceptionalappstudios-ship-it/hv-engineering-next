'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { PRODUCTS, FAMILIES, type Family, type Product } from '@/data/products';
import Arrow from './Arrow';

const FILTERS: [Family | 'all', string][] = [['all', 'All'], ['conveyor', 'Conveyors'], ['lift', 'Goods lifts'], ['rack', 'Racks & storage'], ['work', 'Workstations & trolleys']];

export default function Products() {
  const [f, setF] = useState<Family | 'all'>('all');
  const [open, setOpen] = useState<Product | null>(null);
  const list = PRODUCTS.filter((p) => f === 'all' || p.family === f);
  const ask = () => {
    const sel = document.getElementById('f-product') as HTMLSelectElement | null;
    if (sel && open) sel.value = open.name;
    setOpen(null);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <section className="products light" id="products">
      <div className="wrap">
        <div className="sec-head">
          <div><p className="eyebrow">Products · {PRODUCTS.length} lines</p><h2>Four families. Everything that moves on a plant floor.</h2></div>
          <p className="lede">Every unit is sized to your part, load and building. Hover a card for a short description, click it for the typical specification and a full page.</p>
        </div>
        <div className="filters" role="group" aria-label="Filter products">
          {FILTERS.map(([k, t]) => <button key={k} className={f === k ? 'active' : ''} onClick={() => setF(k)}>{t}</button>)}
        </div>
        <motion.div className="pgrid" layout>
          <AnimatePresence mode="popLayout">
            {list.map((p) => {
              const i = PRODUCTS.indexOf(p);
              return (
                <motion.button key={p.slug} layout type="button" className="pcard" aria-label={`${p.name}: open details`}
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: .96 }} transition={{ duration: .4, ease: [.22, 1, .36, 1] }}
                  onClick={() => setOpen(p)}>
                  <Image src={asset(`/img/products/${p.slug}.webp`)} alt={p.name} fill sizes="(max-width:600px) 100vw, (max-width:1000px) 50vw, 400px" />
                  <div className="shade" />
                  <span className="no">{String(i + 1).padStart(2, '0')} / {PRODUCTS.length}</span>
                  <span className="fam">{FAMILIES[p.family]}</span>
                  <div className="body"><h3>{p.name}</h3><p>{p.blurb}</p></div>
                  <span className="arrow"><Arrow /></span>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div className="modal open" role="dialog" aria-modal="true" aria-labelledby="m-name" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="bg" onClick={() => setOpen(null)} />
            <motion.div className="box" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} transition={{ duration: .45, ease: [.22, 1, .36, 1] }}>
              <button className="close" aria-label="Close" autoFocus onClick={() => setOpen(null)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
              <div style={{ position: 'relative', minHeight: 320 }}><Image src={asset(`/img/products/${open.slug}.webp`)} alt={open.name} fill sizes="50vw" style={{ objectFit: 'cover' }} /></div>
              <div className="txt">
                <p className="eyebrow">{FAMILIES[open.family]}</p>
                <h3 id="m-name">{open.name}</h3>
                <p>{open.blurb}</p>
                <div className="specs">{open.specs.map(([k, v]) => <div key={k}><b>{k}</b>{v}</div>)}</div>
                <p style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--muted)', marginBottom: 20 }}>Typical ranges. Final specification is engineered per project.</p>
                <div className="actions">
                  <button className="btn btn-primary" type="button" onClick={ask}>Ask for this product <Arrow /></button>
                  <Link className="btn btn-ghost" href={`/products/${open.slug}`}>Full page <Arrow /></Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <EscClose onClose={() => setOpen(null)} active={!!open} />
    </section>
  );
}

import { useEffect } from 'react';
import { asset } from '@/lib/asset';
function EscClose({ onClose, active }: { onClose: () => void; active: boolean }) {
  useEffect(() => {
    if (!active) return;
    document.body.style.overflow = 'hidden';
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    addEventListener('keydown', k);
    return () => { removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [active, onClose]);
  return null;
}
