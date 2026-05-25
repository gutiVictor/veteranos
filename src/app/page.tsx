'use client';

import Header from '@/components/sections/header';
import Hero from '@/components/sections/hero';
import About from '@/components/sections/about';
import News from '@/components/sections/news';
import Services from '@/components/sections/services';
import Gallery from '@/components/sections/gallery';
import Donations from '@/components/sections/donations';
import Contact from '@/components/sections/contact';
import Footer from '@/components/sections/footer';
import WhatsAppButton from '@/components/sections/whatsapp-button';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <News />
        <Services />
        <Gallery />
        <Donations />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
