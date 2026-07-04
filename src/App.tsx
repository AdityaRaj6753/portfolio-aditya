import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Services from './components/Services';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#05050a] text-gray-200 antialiased selection:bg-[#00f0ff]/30 selection:text-white">
      {/* Dynamic Grid Background Overlay */}
      <div className="fixed inset-0 bg-[linear-gradient(rgba(18,16,16,0)_1px,#05050a_1px),linear-gradient(90deg,rgba(18,16,16,0)_1px,#05050a_1px)] bg-[size:45px_45px] opacity-10 pointer-events-none z-0" />
      
      {/* Sticky Top Header */}
      <Header />
      
      {/* Main Content Sections */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Services />
        <Projects />
        <Testimonials />
        <Contact />
      </main>

      {/* Footer Branding & Social Links */}
      <Footer />
    </div>
  );
}

