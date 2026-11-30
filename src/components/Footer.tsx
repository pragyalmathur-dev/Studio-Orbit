import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/studioContent';
import { NAV_ITEMS, SectionId } from './Navigation';

interface FooterProps {
  onSelectSection: (sectionId: SectionId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectSection }) => {
  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: SectionId
  ) => {
    e.preventDefault();
    onSelectSection(sectionId);
  };

  return (
    <footer className="bg-[#383D2B] text-[#F4F0E8] border-t border-[#F4F0E8]/15">
      <div className="w-full px-6 md:px-[6.5%] py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#F4F0E8]/15">
          {/* Brand Wordmark & Summary */}
          <div className="md:col-span-5 space-y-3">
            <a
              href="#hero"
              onClick={(e) => handleLinkClick(e, 'hero')}
              className="inline-block font-serif text-3xl text-[#F4F0E8] font-normal tracking-tight hover:opacity-80 transition-opacity"
            >
              {STUDIO_CONFIG.name}
            </a>
            <p className="text-sm text-[#F4F0E8]/75 max-w-sm leading-relaxed">
              {STUDIO_CONFIG.tagline}
            </p>
          </div>

          {/* Navigation — Exact Same Five Links & Order */}
          <div className="md:col-span-3 space-y-4">
            <span className="block text-[11px] uppercase tracking-[0.18em] text-[#F4F0E8]/60">
              Navigation
            </span>
            <nav aria-label="Footer navigation">
              <ul className="space-y-2.5">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.id)}
                      className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#F4F0E8]/85 hover:text-[#F4F0E8] border-b border-transparent hover:border-[#F4F0E8]/60 pb-0.5 transition-colors inline-block whitespace-nowrap"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Direct Contact Details */}
          <div className="md:col-span-4 space-y-4">
            <span className="block text-[11px] uppercase tracking-[0.18em] text-[#F4F0E8]/60">
              Direct Contact
            </span>
            <div className="space-y-3 text-sm">
              <div>
                <span className="block text-[11px] uppercase tracking-[0.14em] text-[#F4F0E8]/55 mb-1">
                  Email
                </span>
                <a
                  href={`mailto:${STUDIO_CONFIG.email}`}
                  className="text-[#F4F0E8] border-b border-[#F4F0E8]/40 hover:border-[#F4F0E8] pb-0.5 transition-colors inline-block"
                >
                  {STUDIO_CONFIG.email}
                </a>
              </div>
              <div>
                <span className="block text-[11px] uppercase tracking-[0.14em] text-[#F4F0E8]/55 mb-1">
                  Telephone
                </span>
                <a
                  href={`tel:${STUDIO_CONFIG.phoneTel}`}
                  className="text-[#F4F0E8] border-b border-[#F4F0E8]/40 hover:border-[#F4F0E8] pb-0.5 transition-colors inline-block"
                >
                  {STUDIO_CONFIG.phoneFormatted}
                </a>
              </div>
              <div>
                <span className="block text-[11px] uppercase tracking-[0.14em] text-[#F4F0E8]/55 mb-1">
                  Location
                </span>
                <span className="text-[#F4F0E8]/85">{STUDIO_CONFIG.location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F4F0E8]/65">
          <div>
            © {STUDIO_CONFIG.copyrightYear} {STUDIO_CONFIG.name}. All rights reserved.
          </div>
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, 'hero')}
            className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#F4F0E8]/85 hover:text-[#F4F0E8] border-b border-[#F4F0E8]/40 hover:border-[#F4F0E8] pb-0.5 transition-colors whitespace-nowrap"
          >
            <span>Back to top</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.75]" />
          </a>
        </div>
      </div>
    </footer>
  );
};
