import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import BackgroundCanvas from './components/3d/BackgroundCanvas';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Contributions from './components/Contributions';
import Projects from './components/Projects';
import Education from './components/Education';
import GitHubDashboard from './components/GitHubDashboard';
import InteractiveTerminal from './components/InteractiveTerminal';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ThemeStudioModal from './components/ThemeStudioModal';
import ModeSelectorModal from './components/ModeSelectorModal';
import SettingsModal from './components/SettingsModal';
import { useState, useEffect } from 'react';

function PortfolioApp() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'contributions', 'projects', 'education', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen text-slate-100 flex flex-col font-sans selection:bg-purple-600 selection:text-white relative">
      {/* Background 3D canvas (behind everything) */}
      <BackgroundCanvas />

      {/* Navigation */}
      <Navbar activeSection={activeSection} onNavigate={setActiveSection} />

      {/* Theme Studio, Mode Selector & Settings Modals */}
      <ThemeStudioModal />
      <ModeSelectorModal />
      <SettingsModal />

      {/* Main Content */}
      <main className="flex-grow relative z-10">
        <Hero />
        <About />
        <Skills />
        <Contributions />
        <Projects />
        <Education />
        <GitHubDashboard />
        <InteractiveTerminal />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioApp />
    </ThemeProvider>
  );
}
