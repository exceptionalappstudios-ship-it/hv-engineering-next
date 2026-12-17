'use client';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Reveal from './Reveal';
gsap.registerPlugin(useGSAP, ScrollTrigger);

const STATS: [number, string, string][] = [[18, '', 'Product lines, from belt conveyors to mezzanine floors'], [80, '+', 'Companies served, including Zydus, Crompton Greaves and Apollo'], [9, 'yrs', 'Designing and fabricating in Vadodara since 2017'], [100, '%', 'Customised to your layout, load and takt time']];

export default function Stats() {
  const scope = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    scope.current!.querySelectorAll<HTMLElement>('.n').forEach((n) => {
      const end = +n.dataset.n!, o = { v: 0 }, t = n.firstChild as Text;
      t.textContent = '0';
      gsap.to(o, { v: end, duration: 2, ease: 'power3.out', scrollTrigger: { trigger: n, start: 'top 88%', once: true }, onUpdate: () => { t.textContent = Math.round(o.v).toLocaleString('en-IN'); } });
    });
  }, { scope });
  return (
    <section className="stats" ref={scope}>
      <div className="wrap"><div className="grid">
        {STATS.map(([n, sup, t], i) => (
          <Reveal key={t} className="stat" delay={i * .08}><div className="n" data-n={n}>{n}<sup>{sup}</sup></div><div className="t">{t}</div></Reveal>
        ))}
      </div></div>
    </section>
  );
}
