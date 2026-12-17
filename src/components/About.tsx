'use client';
import { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Reveal from './Reveal';
import { asset } from '@/lib/asset';
gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function About() {
  const scope = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.to('.about .pic img', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: scope.current, start: 'top bottom', end: 'bottom top', scrub: 1 } });
  }, { scope });
  return (
    <section className="about" id="about" ref={scope}>
      <div className="wrap">
        <Reveal className="pic">
          <Image src={asset("/img/director.webp")} alt="Hiren Chauhan, proprietor of HV Engineering" fill sizes="(max-width:900px) 100vw, 560px" style={{ objectFit: 'cover', transform: 'scale(1.1)' }} />
          <div className="quote"><b>“Quality with integrity.”</b><span>Hiren Chauhan · Proprietor</span></div>
        </Reveal>
        <div>
          <p className="eyebrow">About HV Engineering</p>
          <h2>Raised from scratch in Vadodara, 2017.</h2>
          <p>HV Engineering laid its cornerstone in Gujarat&apos;s industrial heartland and grew into a full-range maker of material handling equipment and storage systems: conveyor systems, goods lifts, assembly lines and tables, industrial and commercial racks, trolleys, hydraulic stackers and mezzanine floors. Every project is customised to the customer&apos;s requirement, and the firm&apos;s aim is to expand that customer-driven approach worldwide.</p>
          <div className="values">
            <div><b>Creditable integrity</b><span>Say what we will do, then do it.</span></div>
            <div><b>Effective team work</b><span>Sales, design, production and procurement in one room.</span></div>
            <div><b>Quality assurance</b><span>Every unit trial-assembled before it leaves the works.</span></div>
          </div>
          <div className="team">{['Ramesh Chandra Lad · HR', 'Komal More · Sales', 'Twinkle Patel · Design', 'Mitul Chauhan · Production', 'Marvin Patel · Procurement', 'Ar. Vibha Chauhan · Product design'].map((t) => <span key={t}>{t}</span>)}</div>
        </div>
      </div>
    </section>
  );
}
