'use client';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function FooterDrift() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.to(ref.current, { xPercent: -8, ease: 'none', scrollTrigger: { trigger: ref.current!.closest('footer'), start: 'top bottom', end: 'bottom bottom', scrub: 1 } });
  }, { scope: ref });
  return <div className="bigtext" ref={ref} aria-hidden="true">HV ENGINEERING</div>;
}
