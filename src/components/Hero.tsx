import { Suspense, lazy, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Arrow from './Arrow';
import Magnetic from './Magnetic';
import { useIntro } from './Intro';

gsap.registerPlugin(useGSAP);
const Conveyor3D = lazy(() => import('./Conveyor3D'));

export default function Hero() {
  const { ready } = useIntro();
  const scope = useRef<HTMLElement>(null);
  const reduce = !!useReducedMotion();

  useGSAP(() => {
    if (!ready || reduce) return;
    gsap.timeline({ defaults: { ease: 'power4.out' } })
      .to('.hero h1 .l span', { y: 0, duration: 1.1, stagger: .12 })
      .from('.hero .eyebrow', { opacity: 0, y: 10, duration: .6 }, '-=.9')
      .from('.hero .lede, .hero .cta, .hero .chips', { opacity: 0, y: 24, duration: .9, stagger: .12 }, '-=.6')
      .from('.hero-art', { opacity: 0, scale: .92, x: 40, duration: 1.4, ease: 'power3.out' }, '-=1.2')
      .from('.hero-tag', { opacity: 0, y: 14, duration: .6, stagger: .15 }, '-=.6');
  }, { scope, dependencies: [ready, reduce] });

  return (
    <section className="hero" ref={scope}>
      <div className="wrap">
        <div>
          <p className="eyebrow">Material handling equipment · Makarpura GIDC, Vadodara</p>
          <h1 style={{ marginTop: 22 }}>
            <span className="l"><span style={reduce ? { transform: 'none' } : undefined}>We move what</span></span>
            <span className="l"><span className="accent" style={reduce ? { transform: 'none' } : undefined}>your factory</span></span>
            <span className="l"><span className="accent" style={reduce ? { transform: 'none' } : undefined}>makes.</span></span>
          </h1>
          <p className="lede">Conveyors, goods lifts, racks and assembly lines, designed and fabricated in-house at Vadodara for chemical, pharmaceutical and fabrication plants across India.</p>
          <div className="cta">
            <Magnetic><a className="btn btn-primary" href="#contact">Request a quote <Arrow /></a></Magnetic>
            <Magnetic><a className="btn btn-ghost" href="#products">Explore 18 products</a></Magnetic>
          </div>
          <div className="chips">
            {['Conveyors', 'Goods lifts', 'Racks & storage', 'Workstations', 'Trolleys'].map((c) => <a key={c} href="#products">{c}</a>)}
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <Suspense fallback={null}><Conveyor3D reduce={reduce} /></Suspense>
          <div className="hero-tag t1">Roller pitch<b>300 mm</b></div>
          <div className="hero-tag t2">Frame<b>Powder-coated MS</b></div>
          <div className="hero-tag t3">Built &amp; tested<b>Vadodara works</b></div>
        </div>
      </div>
      <div className="scroll-hint" aria-hidden="true" />
    </section>
  );
}
