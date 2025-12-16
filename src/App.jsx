import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Problematic from './components/Problematic';
import ControlOperate from './components/ControlOperate';
import ValueProps from './components/ValueProps';
import ValueSection from './components/ValueSection';
import CTA from './components/CTA';
import Footer from './components/Footer';
import { LanguageProvider } from './i18n/LanguageContext';

const App = () => {
  return (
    <LanguageProvider>
      <div className="app-shell">
        <Navbar />
        <main>
          <section id="inicio">
            <Hero />
          </section>

          <section id="problema">
            <Problematic />
          </section>

          <section id="control">
            <ControlOperate />
          </section>

          <section id="suite">
            <ValueProps />
          </section>

          <section id="comparativa">
            <ValueSection />
          </section>

          <section id="contacto">
            <CTA />
          </section>
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
};

export default App;
