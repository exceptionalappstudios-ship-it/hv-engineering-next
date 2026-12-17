import type { Metadata } from 'next';
import { Sora, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import SmoothScroll from '@/components/SmoothScroll';
import Cursor from '@/components/Cursor';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import WhatsApp from '@/components/WhatsApp';
import { asset } from '@/lib/asset';

const sora = Sora({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--font-sora', display: 'swap' });
const dm = DM_Sans({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-dm', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  title: { default: 'HV Engineering | Material handling equipment, Vadodara', template: '%s | HV Engineering' },
  description: 'Conveyors, goods lifts, racks and assembly lines designed and fabricated in-house at Makarpura GIDC, Vadodara, for chemical, pharmaceutical and fabrication plants across India.',
  icons: { icon: asset('/img/logo.svg') },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${dm.variable} ${mono.variable}`}>
      <body>
        <SmoothScroll>
          <Cursor />
          <Nav />
          {children}
          <Footer />
          <WhatsApp />
        </SmoothScroll>
      </body>
    </html>
  );
}
