import portfolioData from './data/portfolioData';
import useTheme from './hooks/useTheme';
import useScrollSpy from './hooks/useScrollSpy';

import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import CustomCursor from './components/CustomCursor';
import BackToTop from './components/BackToTop';
import Footer from './components/Footer';

import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Education from './sections/Education';
import Contact from './sections/Contact';

// Navigation entries. `id` must match the section's id attribute.
const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];
const SECTION_IDS = NAV_LINKS.map((link) => link.id);

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useScrollSpy(SECTION_IDS);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>

      <ScrollProgress />
      <CustomCursor />
      <Navbar
        links={NAV_LINKS}
        active={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        brand="Gunesh Murugesan"
      />

      <main id="main">
        <Hero data={portfolioData} />
        <About data={portfolioData} />
        <Skills data={portfolioData} />
        <Projects data={portfolioData} />
        <Education data={portfolioData} />
        <Contact data={portfolioData} />
      </main>

      <Footer data={portfolioData} />
      <BackToTop />
    </>
  );
}
