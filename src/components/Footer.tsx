import Link from 'next/link';
import Image from 'next/image';
import { CONTACT } from '@/data/products';
import FooterDrift from './FooterDrift';
import { asset } from '@/lib/asset';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <FooterDrift />
        <div className="fgrid">
          <div><Link className="brand" href="/"><Image src={asset("/img/logo.svg")} alt="" width={42} height={38} /><span>HV ENGINEERING<small>MATERIAL HANDLING · STORAGE</small></span></Link><p>Material handling equipment and storage systems, designed and built in Vadodara since 2017.</p></div>
          <div><h4>Products</h4><Link href="/#products">Conveyors</Link><Link href="/#products">Goods lifts</Link><Link href="/#products">Racks &amp; storage</Link><Link href="/#products">Workstations &amp; trolleys</Link></div>
          <div><h4>Company</h4><Link href="/#about">About us</Link><Link href="/#process">How we work</Link><Link href="/#floor">Shop floor</Link><Link href="/#contact">Contact</Link></div>
          <div><h4>Reach us</h4><p>{CONTACT.phone1}<br />{CONTACT.phone2}<br />{CONTACT.email}</p></div>
        </div>
        <div className="fbot">
          <span>© 2026 HV Engineering. All rights reserved. Redesign concept.</span>
          <div className="social">
            <a href="https://www.linkedin.com/company/hvengineering" target="_blank" rel="noopener" aria-label="LinkedIn"><svg viewBox="0 0 24 24"><path d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1-.02-5zM3 9h4v12H3zm7 0h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.4 2.6 4.4 6V21h-4v-5.3c0-1.3 0-2.9-1.8-2.9s-2.1 1.4-2.1 2.8V21h-4z" /></svg></a>
            <a href="https://www.instagram.com/hv_engineering" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM21 8c-.1-1.6-.4-3-1.6-4.2S16.6 2.3 15 2.2C13.4 2.1 10.6 2.1 9 2.2c-1.6.1-3 .4-4.2 1.6S3.3 6.4 3.2 8c-.1 1.6-.1 4.4 0 6 .1 1.6.4 3 1.6 4.2s2.6 1.5 4.2 1.6c1.6.1 4.4.1 6 0 1.6-.1 3-.4 4.2-1.6s1.5-2.6 1.6-4.2c.1-1.6.1-4.4 0-6zm-2.3 8.8a3.3 3.3 0 0 1-1.9 1.9c-1.3.5-4.4.4-5.8.4s-4.5.1-5.8-.4a3.3 3.3 0 0 1-1.9-1.9C2.8 15.5 2.9 12.4 2.9 11s-.1-4.5.4-5.8A3.3 3.3 0 0 1 5.2 3.3C6.5 2.8 9.6 2.9 11 2.9s4.5-.1 5.8.4a3.3 3.3 0 0 1 1.9 1.9c.5 1.3.4 4.4.4 5.8s.1 4.5-.4 5.8z" /></svg></a>
            <a href="https://www.facebook.com/HV-Engineering-103225611244134" target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M13.5 21v-7h2.4l.4-3h-2.8V9.2c0-.9.3-1.5 1.5-1.5h1.5V5.1c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8V11H8v3h2.6v7z" /></svg></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
