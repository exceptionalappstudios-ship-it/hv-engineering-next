'use client';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Reveal from './Reveal';
gsap.registerPlugin(useGSAP, ScrollTrigger);

const STEPS = [['Site visit & requirement', 'An engineer measures the floor, the part and the flow, and notes loads, speeds and the building constraints.', 'Within a week'], ['Design & quotation', 'Layout and CAD drawings built around your takt time, with a quotation and delivery schedule.', 'Customer-driven design'], ['Fabrication in Vadodara', 'Cut, welded, powder-coated and trial-assembled at the Makarpura GIDC works before dispatch.', 'Quality with integrity'], ['Installation & service', 'Our team installs and commissions on site and stays available round the clock for support.', 'Round-the-clock service']];

export default function Process() {
  const scope = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.to('.steps .line', { width: '100%', ease: 'none', scrollTrigger: { trigger: '.steps', start: 'top 75%', end: 'bottom 60%', scrub: 1 } });
  }, { scope });
  return (
    <section className="process light" id="process" ref={scope}>
      <div className="wrap">
        <div className="sec-head">
          <div><p className="eyebrow">How we work</p><h2>From a site visit to a running line.</h2></div>
          <p className="lede">One team handles survey, design, fabrication and installation, so there is one phone number to call before and after commissioning.</p>
        </div>
        <div className="steps">
          <div className="line" />
          {STEPS.map(([h, p, d], i) => <Reveal key={h} className="step" delay={i * .1}><span className="dot">{String(i + 1).padStart(2, '0')}</span><h3>{h}</h3><p>{p}</p><span className="dur">{d}</span></Reveal>)}
        </div>
      </div>
    </section>
  );
}
