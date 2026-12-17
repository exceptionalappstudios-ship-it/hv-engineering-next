import { useEffect, useState } from 'react';
import { getProduct } from './data/products';
import { IntroProvider } from './components/Intro';
import SmoothScroll from './components/SmoothScroll';
import Preloader from './components/Preloader';
import Cursor from './components/Cursor';
import Nav from './components/Nav';
import Footer from './components/Footer';
import WhatsApp from './components/WhatsApp';
import ProductPage from './components/ProductPage';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Stats from './components/Stats';
import Products from './components/Products';
import Floor from './components/Floor';
import Process from './components/Process';
import Industries from './components/Industries';
import About from './components/About';
import Contact from './components/Contact';

/* Routing on location.hash: a product slug shows that product's page; any
   other hash is a section id on the home page. */
const readHash = () => decodeURIComponent(location.hash.replace(/^#/, ''));

function Home() {
  return (
    <main id="top">
      <Hero /><Marquee /><Stats /><Products /><Floor /><Process /><Industries /><About /><Contact />
    </main>
  );
}

export default function App() {
  const [hash, setHash] = useState(readHash);
  useEffect(() => {
    const f = () => setHash(readHash());
    addEventListener('hashchange', f);
    return () => removeEventListener('hashchange', f);
  }, []);
  const product = getProduct(hash);
  // Scroll to a section after the home page has rendered (also when coming back from a product page).
  useEffect(() => {
    if (product || !hash) return;
    const t = setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' }), 60);
    return () => clearTimeout(t);
  }, [hash, product]);

  return (
    <IntroProvider>
      <SmoothScroll>
        <Preloader />
        <Cursor />
        <Nav />
        {product ? <ProductPage key={product.slug} slug={product.slug} /> : <Home />}
        <Footer />
        <WhatsApp />
      </SmoothScroll>
    </IntroProvider>
  );
}
