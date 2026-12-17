'use client';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Fades a block up when it enters the viewport. Blocks already on screen at load stay as they are. */
export default function Reveal({ children, className = '', as: Tag = 'div', delay = 0 }: { children: React.ReactNode; className?: string; as?: 'div' | 'figure' | 'section'; delay?: number }) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const el = ref.current!;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < innerHeight * .9) return;
    gsap.set(el, { opacity: 0, y: 36 });
    ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => gsap.to(el, { opacity: 1, y: 0, duration: .9, delay, ease: 'power3.out', clearProps: 'transform' }) });
  }, { scope: ref });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const T = Tag as any;
  return <T ref={ref} className={className}>{children}</T>;
}
