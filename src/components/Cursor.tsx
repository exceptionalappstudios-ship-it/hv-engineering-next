'use client';
import { useEffect, useRef } from 'react';

export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!matchMedia('(hover:hover)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current!;
    const move = (e: MouseEvent) => { el.classList.add('on'); el.style.transform = `translate(${e.clientX}px,${e.clientY}px) translate(-50%,-50%)`; };
    const over = (e: MouseEvent) => { const t = e.target as HTMLElement; el.classList.toggle('big', !!t.closest('a,button,.pcard')); };
    addEventListener('mousemove', move); addEventListener('mouseover', over);
    return () => { removeEventListener('mousemove', move); removeEventListener('mouseover', over); };
  }, []);
  return <div id="cursor" ref={ref} aria-hidden="true" />;
}
