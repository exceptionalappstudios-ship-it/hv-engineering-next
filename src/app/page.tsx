import { IntroProvider } from '@/components/Intro';
import Preloader from '@/components/Preloader';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Stats from '@/components/Stats';
import Products from '@/components/Products';
import Floor from '@/components/Floor';
import Process from '@/components/Process';
import Industries from '@/components/Industries';
import About from '@/components/About';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <IntroProvider>
      <Preloader />
      <main id="top">
        <Hero />
        <Marquee />
        <Stats />
        <Products />
        <Floor />
        <Process />
        <Industries />
        <About />
        <Contact />
      </main>
    </IntroProvider>
  );
}
