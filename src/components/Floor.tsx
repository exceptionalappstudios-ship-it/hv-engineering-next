'use client';
import { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { asset } from '@/lib/asset';
gsap.registerPlugin(useGSAP, ScrollTrigger);

const SHOTS = [['banner1', 'Assembly line', 'Twin-lane belt line with workstations'], ['banner2', 'FIFO rack', 'Gravity flow racks for line-side feeding'], ['banner3', 'Industrial rack', 'Heavy-duty pallet racking'], ['banner4', 'Trolleys', 'Custom material handling trolleys'], ['banner5', 'Palletize conveyor', 'Pallet handling into dispatch'], ['banner6', 'Tow-line conveyor', 'Floor chain towing paced carts'], ['banner9', 'Wire rope goods lift', 'Caged goods lifts across floors']];

export default function Floor() {
  const scope = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 901px)', () => {
      const t = scope.current!.querySelector<HTMLElement>('.track')!; const pr = scope.current!.querySelector<HTMLElement>('.progress i')!;
      const dist = () => t.scrollWidth - innerWidth + 40;
      gsap.to(t, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: scope.current, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true, onUpdate: (s) => { pr.style.width = s.progress * 100 + '%'; } } });
      gsap.to(scope.current!.querySelectorAll('.shot img'), { scale: 1, ease: 'none', scrollTrigger: { trigger: scope.current, start: 'top top', end: () => '+=' + dist(), scrub: 1 } });
    });
    return () => mm.revert();
  }, { scope });
  return (
    <section className="floor" id="floor" ref={scope}>
      <div className="wrap"><div className="sec-head">
        <div><p className="eyebrow">On the shop floor</p><h2>Installed, running, photographed on site.</h2></div>
        <p className="lede">Real installations from HV Engineering projects. Scroll to move along the line.</p>
      </div></div>
      <div className="hscroll"><div className="track">
        {SHOTS.map(([f, k, t], i) => (
          <figure className="shot" key={f}>
            <Image src={asset(`/img/${f}.webp`)} alt={t} fill sizes="(max-width:900px) 82vw, 640px" />
            <figcaption className="cap"><div><span>{k}</span><br /><b>{t}</b></div><small>{String(i + 1).padStart(2, '0')} / {String(SHOTS.length).padStart(2, '0')}</small></figcaption>
          </figure>
        ))}
      </div><div className="progress" aria-hidden="true"><i /></div></div>
    </section>
  );
}
