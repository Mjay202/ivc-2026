import { useEffect } from 'react';
import { FlyerSection } from './landing/FlyerSection';
import { Gallery } from './landing/Gallery';
import { Header, Hero } from './landing/Hero';
import { About, BusinessGrant, Competitions, Experiences, FAQ, Timeline, WhyAttend } from './landing/ProgramSections';
import { Footer, Registration } from './landing/Registration';
import './landing/landing.css';

export default function App() {
  useEffect(() => {
    function enter() {
      const fragment = location.hash.slice(1);
      if (fragment) document.getElementById(fragment)?.scrollIntoView({ behavior: 'instant' });
    }
    enter();
  }, []);

  return <div id="top" className="event-page">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Header />
    <main id="main-content" tabIndex={-1}>
      <Hero />
      <About />
      <FlyerSection />
      <Experiences />
      <BusinessGrant />
      <Competitions />
      <Timeline />
      <Gallery />
      <WhyAttend />
      <FAQ />
      <Registration />
    </main>
    <Footer />
  </div>;
}
