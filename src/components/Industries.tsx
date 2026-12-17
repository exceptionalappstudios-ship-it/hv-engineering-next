import Image from 'next/image';
import Reveal from './Reveal';
import { asset } from '@/lib/asset';
const IND = [['s1', 'Chemical', 'Drum and bag handling, corrosion-resistant finishes, chain and slat conveyors for heavy loads.'], ['s2', 'Pharmaceutical', 'Stainless and cleanable surfaces, FIFO storage, packing-line conveyors and assembly tables.'], ['s3', 'Fabrication', 'Roller tables, ball-transfer stations, goods lifts and mezzanines for heavy sheet and part flow.']];
export default function Industries() {
  return (
    <section className="industries light" id="industries">
      <div className="wrap">
        <div className="sec-head"><div><p className="eyebrow">Industries</p><h2>Built for the plants around us.</h2></div></div>
        <div className="ind">
          {IND.map(([f, h, p], i) => (
            <Reveal key={f} className="icard" delay={i * .1}>
              <Image src={asset(`/img/${f}.webp`)} alt={`${h} plant`} fill sizes="(max-width:800px) 100vw, 400px" style={{ objectFit: 'cover' }} />
              <span className="k">{String(i + 1).padStart(2, '0')}</span>
              <div className="t"><h3>{h}</h3><p>{p}</p></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
