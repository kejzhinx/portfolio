import { useState, useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import PortfolioLoader from './components/PortfolioLoader';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import SkillsPage from './pages/SkillsPage';
import ContactPage from './pages/ContactPage';

function PortfolioShell() {
  const { isDark } = useTheme();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    document.documentElement.style.cursor = 'auto';
    document.body.style.cursor = 'auto';
  }, []);

  return (
    <div
      className={`min-h-screen flex flex-col relative selection:bg-indigo-500/30 selection:text-indigo-200 ${
        isDark ? 'bg-[#070B14] text-white' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Sequential Jumping Letter Loader: "Loading my portfolio" */}
      {isLoading && (
        <PortfolioLoader onComplete={() => setIsLoading(false)} />
      )}

      <Navbar />

      <main className="flex-1">
        <section id="home">
          <HomePage />
        </section>
        <section id="about">
          <AboutPage />
        </section>
        <section id="projects">
          <ProjectsPage />
        </section>
        <section id="skills">
          <SkillsPage />
        </section>
        <section id="contact">
          <ContactPage />
        </section>
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <PortfolioShell />
      </ThemeProvider>
    </BrowserRouter>
  );
}
