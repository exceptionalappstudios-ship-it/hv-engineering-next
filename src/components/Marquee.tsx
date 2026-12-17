import Image from 'next/image';
import { asset } from '@/lib/asset';
const LOGOS = [['crompton_greaves', 'Crompton Greaves'], ['apollo', 'Apollo'], ['idex', 'IDEX'], ['akshaya_patra', 'Akshaya Patra'], ['ttk_prestige', 'TTK Prestige'], ['fmc', 'FMC'], ['hle_glascoat', 'HLE Glascoat'], ['rotex', 'Rotex'], ['jyoti', 'Jyoti'], ['bufab', 'Bufab'], ['sure_safety', 'Sure Safety'], ['rr_cable', 'RR Cable'], ['shree_maruti', 'Shree Maruti'], ['tel', 'TEL'], ['cosmos', 'Cosmos']];
export default function Marquee() {
  const row = (k: string) => LOGOS.map(([f, n]) => <Image key={k + f} src={asset(`/img/clients/${f}.png`)} alt={n} width={98} height={46} style={{ width: 'auto' }} />);
  return (
    <section className="trust" aria-label="Clients">
      <p className="label">Running on shop floors of 80+ companies</p>
      <div className="marquee"><div className="track">{row('a')}{row('b')}</div></div>
    </section>
  );
}
