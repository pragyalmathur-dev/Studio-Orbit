import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/studioContent';

export type SectionId = 'hero' | 'about' | 'our-focus' | 'selected-work' | 'contact';

export const NAV_ITEMS: Array<{ id: SectionId; label: string; href: string }> = [
  { id: 'hero', label: 'HOME', href: '#hero' },
  { id: 'about', label: 'ABOUT US', href: '#about' },
  { id: 'our-focus', label: 'WHAT WE DO', href: '#our-focus' },
  { id: 'selected-work', label: 'OUR WORK', href: '#selected-work' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
];

interface NavigationProps {
  activeSection: SectionId;
  onSelectSection: (sectionId: SectionId) => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeSection,
  onSelectSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: SectionId
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onSelectSection(sectionId);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        isScrolled || mobileMenuOpen
          ? 'bg-[#F4F0E8]/95 backdrop-blur-sm border-b border-[#211F1B]/12'
          : 'bg-[#F4F0E8] lg:bg-transparent border-b border-[#211F1B]/10 lg:border-transparent'
      }`}
    >
      <div className="w-full px-6 md:px-[6.5%] h-16 md:h-20 flex items-center justify-between gap-6">
        {/* Brand Wordmark */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, 'hero')}
          className="flex items-center hover:opacity-80 transition-opacity shrink-0 overflow-hidden h-10 md:h-12 focus-visible:outline-2 focus-visible:outline-[#383D2B] focus-visible:outline-offset-4"
          aria-label={`${STUDIO_CONFIG.name} — Back to top`}
        >
          {!logoError ? (
            <img
              src="/assets/aistudio/Studio_Orbit_Forest_Green_Logo_0bc8b332.png"
              alt={STUDIO_CONFIG.name}
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-[64px] md:h-[76px] w-auto object-contain -ml-1.5 mix-blend-multiply select-none"
            />
          ) : (
            <span className="font-serif text-2xl font-normal tracking-tight text-[#211F1B] whitespace-nowrap">
              {STUDIO_CONFIG.name}
            </span>
          )}
        </a>

        {/* Desktop & Tablet Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center md:gap-5 lg:gap-9"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-[11px] font-medium tracking-[0.14em] uppercase whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-200 ${
                  isActive
                    ? 'text-[#211F1B] border-[#211F1B]'
                    : 'text-[#211F1B]/75 border-transparent hover:text-[#211F1B] hover:border-[#211F1B]/45'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden w-11 h-11 -mr-2 flex items-center justify-center text-[#211F1B] hover:opacity-75 transition-opacity cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5 stroke-[1.75]" /> : <Menu className="w-5 h-5 stroke-[1.75]" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="md:hidden bg-[#F4F0E8] border-t border-[#211F1B]/12 px-6 py-5"
        >
          <ul className="flex flex-col divide-y divide-[#211F1B]/10">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between py-3.5 text-xs font-medium tracking-[0.16em] uppercase transition-colors ${
                      isActive ? 'text-[#211F1B]' : 'text-[#57534B] hover:text-[#211F1B]'
                    }`}
                  >
                    <span
                      className={
                        isActive
                          ? 'border-b border-[#211F1B] pb-0.5'
                          : 'border-b border-transparent pb-0.5'
                      }
                    >
                      {item.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
};
