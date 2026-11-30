import React, { useState, useEffect, useCallback } from 'react';
import { Navigation, SectionId } from './components/Navigation';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { HomePage } from './pages/HomePage';

const SECTION_IDS: SectionId[] = [
  'hero',
  'about',
  'our-focus',
  'selected-work',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('hero');

  const scrollToSection = useCallback((sectionId: SectionId) => {
    setActiveSection(sectionId);

    if (typeof window !== 'undefined') {
      const hashValue = `#${sectionId}`;
      if (window.location.hash !== hashValue) {
        window.history.pushState(null, '', hashValue);
      }

      if (sectionId === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, []);

  // Scrollspy to keep active navigation link synchronized with viewport position
  useEffect(() => {
    const updateActiveFromScroll = () => {
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // If near the very bottom of the document, activate Contact
      if (scrollY + viewportHeight >= docHeight - 80) {
        setActiveSection('contact');
        return;
      }

      // Account for fixed header offset (~120px activation line)
      const triggerY = scrollY + 140;
      let current: SectionId = 'hero';

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.offsetTop <= triggerY) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    const handleInitialHash = () => {
      const hash = window.location.hash.replace('#', '') as SectionId;
      if (SECTION_IDS.includes(hash)) {
        setActiveSection(hash);
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'auto', block: 'start' });
        }
      } else {
        updateActiveFromScroll();
      }
    };

    handleInitialHash();
    window.addEventListener('scroll', updateActiveFromScroll, { passive: true });
    window.addEventListener('resize', updateActiveFromScroll, { passive: true });
    window.addEventListener('hashchange', handleInitialHash);

    return () => {
      window.removeEventListener('scroll', updateActiveFromScroll);
      window.removeEventListener('resize', updateActiveFromScroll);
      window.removeEventListener('hashchange', handleInitialHash);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F0E8] text-[#211F1B]">
      {/* Subtle Pointer Cursor */}
      <CustomCursor />

      {/* Top Navigation */}
      <Navigation
        activeSection={activeSection}
        onSelectSection={scrollToSection}
      />

      {/* Single Scrolling Homepage */}
      <main className="main-container flex-1">
        <HomePage onSelectSection={scrollToSection} />
      </main>

      {/* Deep Olive Footer */}
      <Footer onSelectSection={scrollToSection} />
    </div>
  );
}
