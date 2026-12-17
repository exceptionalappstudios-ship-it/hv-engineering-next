'use client';
import { useRef } from 'react';
import gsap from 'gsap';

/** Wraps a .btn and pulls it toward the pointer. */
export default function Magnetic({ children }: { children: React.ReactElement }) {
  const ref = useRef<HTMLSpanElement>(null);
  const ok = () => typeof window !== 'undefined' && matchMedia('(hover:hover)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  return (
    <span ref={ref} style={{ display: 'inline-block' }}
      onMouseMove={(e) => { if (!ok()) return; const r = ref.current!.getBoundingClientRect(); gsap.to(ref.current, { x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .35, duration: .4 }); }}
      onMouseLeave={() => { if (!ok()) return; gsap.to(ref.current, { x: 0, y: 0, duration: .6, ease: 'elastic.out(1,.4)' }); }}>
      {children}
    </span>
  );
}
