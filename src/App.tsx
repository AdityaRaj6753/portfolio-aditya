import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Services from './components/Services';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ThreeDBackground from './components/ThreeDBackground';

export default function App() {
  return (
    <div className="relative min-h-screen bg-transparent text-gray-200 antialiased selection:bg-[#00f0ff]/30 selection:text-white">
      {/* Interactive 3D Canvas Background */}
      <ThreeDBackground />
      
      {/* Sticky Top Header */}
      <Header />
      
      {/* Main Content Sections (with transparent glassmorphic backgrounds to reveal the 3D scene) */}
      <main className="relative z-10 pointer-events-none">
        {/* React container elements must restore pointer-events so clicks work */}
        <div className="pointer-events-auto">
          <Hero />
        </div>
        <div className="pointer-events-auto">
          <About />
        </div>
        <div className="pointer-events-auto">
          <Skills />
        </div>
        <div className="pointer-events-auto">
          <Services />
        </div>
        <div className="pointer-events-auto">
          <Projects />
        </div>
        <div className="pointer-events-auto">
          <Testimonials />
        </div>
        <div className="pointer-events-auto">
          <Contact />
        </div>
      </main>

      {/* Footer Branding & Social Links */}
      <div className="pointer-events-auto">
        <Footer />
      </div>
    </div>
  );
}

