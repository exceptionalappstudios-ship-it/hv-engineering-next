import { useEffect, useState } from 'react';
import Arrow from './Arrow';
import { asset } from '../lib/asset';

const LINKS = [['#products', 'Products'], ['#floor', 'Shop floor'], ['#process', 'How we work'], ['#industries', 'Industries'], ['#about', 'About'], ['#contact', 'Contact']];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(scrollY > 40); f();
    addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f);
  }, []);
  return (
    <>
      <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="wrap">
          <a className="brand" href="#top" aria-label="HV Engineering home"><img src={asset("/img/logo.svg")} alt="" width={42} height={38} /><span>HV ENGINEERING<small>VADODARA · EST. 2017</small></span></a>
          <nav className="menu" aria-label="Main">{LINKS.map(([h, t]) => <a key={h} href={h}>{t}</a>)}</nav>
          <a className="btn btn-primary" href="#contact">Request a quote <Arrow /></a>
          <button className="burger" aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}><i /><i /><i /></button>
        </div>
      </header>
      <nav className={`mobile ${open ? 'open' : ''}`} id="mobile-menu" aria-label="Mobile">
        {LINKS.map(([h, t]) => <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>)}
        <a className="btn btn-primary" href="#contact" onClick={() => setOpen(false)}>Request a quote</a>
      </nav>
    </>
  );
}
