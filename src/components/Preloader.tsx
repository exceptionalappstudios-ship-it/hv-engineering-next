'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useIntro } from './Intro';

export default function Preloader() {
  const { setReady } = useIntro();
  const [done, setDone] = useState(false);
  const num = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finish = () => { setDone(true); setReady(true); };
    if (reduce) { finish(); return; }
    const o = { v: 0 };
    const tw = gsap.to(o, {
      v: 100, duration: 1.3, ease: 'power2.inOut',
      onUpdate() { if (num.current) num.current.textContent = String(Math.round(o.v)); if (bar.current) bar.current.style.width = o.v + '%'; },
      onComplete: finish,
    });
    const fallback = setTimeout(finish, 2600);
    return () => { tw.kill(); clearTimeout(fallback); };
  }, [setReady]);
  return (
    <div id="loader" className={done ? 'done' : ''} aria-hidden="true">
      <div><div className="num" ref={num}>0</div><div className="bar"><i ref={bar} /></div></div>
    </div>
  );
}
