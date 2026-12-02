import React, { useState } from 'react';
import { WHAT_WE_DO_SERVICES } from '../data/studioContent';

interface TrackConfig {
  id: string;
  items: string[];
  direction: 'left' | 'right';
  duration: string;
}

const SERVICE_TRACKS: TrackConfig[] = [
  {
    id: 'track-1',
    items: WHAT_WE_DO_SERVICES.slice(0, 4),
    direction: 'left',
    duration: '36s',
  },
  {
    id: 'track-2',
    items: WHAT_WE_DO_SERVICES.slice(4, 8),
    direction: 'right',
    duration: '42s',
  },
  {
    id: 'track-3',
    items: WHAT_WE_DO_SERVICES.slice(8),
    direction: 'left',
    duration: '32s',
  },
];

export const WhatWeDoMarquee: React.FC = () => {
  const [hoveredService, setHoveredService] = useState<string | null>(null);

  return (
    <section
      id="our-focus"
      aria-labelledby="what-we-do-heading"
      className="w-full bg-[#F4F0E8] border-y border-[#211F1B]/12 scroll-mt-16 md:scroll-mt-20 overflow-hidden"
    >
      {/* Editorial Section Header */}
      <div className="w-full px-6 md:px-[6.5%] pt-20 pb-12 lg:pt-24 lg:pb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#211F1B]">
              OUR SERVICES
            </span>
            <span aria-hidden="true" className="w-10 h-px bg-[#211F1B]/40 shrink-0" />
          </div>
          <h2
            id="what-we-do-heading"
            className="text-[2.5rem] sm:text-[3.25rem] lg:text-[3.75rem] text-[#211F1B] font-light leading-[1.04] tracking-[-0.025em]"
          >
            What We Do
          </h2>
        </div>

        <p className="text-sm text-[#57534B] max-w-sm leading-relaxed font-normal">
          Eleven disciplines working in orbit — from brand foundations and design systems to digital growth and film.
        </p>
      </div>

      {/* Three Counter-Drifting Kinetic Typographic Ribbons (Non-clickable, No Arrows) */}
      <div
        className="w-full border-t border-[#211F1B]/12 divide-y divide-[#211F1B]/12"
        onMouseLeave={() => setHoveredService(null)}
      >
        {SERVICE_TRACKS.map((track) => {
          const animationClass =
            track.direction === 'left' ? 'animate-orbit-left' : 'animate-orbit-right';

          return (
            <div
              key={track.id}
              className="orbit-track relative w-full overflow-hidden py-7 sm:py-9 lg:py-10 select-none"
            >
              <div
                className={`flex w-max ${animationClass}`}
                style={{ '--marquee-duration': track.duration } as React.CSSProperties}
              >
                {/* Duplicate twice for a seamless infinite orbital loop */}
                {[0, 1].map((loopIndex) => (
                  <div
                    key={loopIndex}
                    aria-hidden={loopIndex === 1 ? true : undefined}
                    className="flex items-center shrink-0"
                  >
                    {track.items.map((service, itemIndex) => {
                      const isHovered = hoveredService === service;
                      const isDimmed = hoveredService !== null && !isHovered;
                      const isOliveAccent = (itemIndex + (track.direction === 'right' ? 1 : 0)) % 2 === 1;

                      return (
                        <div
                          key={`${loopIndex}-${service}`}
                          className="flex items-center shrink-0"
                        >
                          <span
                            onMouseEnter={() => setHoveredService(service)}
                            className={`relative inline-block px-6 sm:px-9 lg:px-12 text-2xl sm:text-3xl lg:text-[2.65rem] leading-[1.15] tracking-[-0.025em] cursor-default transition-all duration-300 ${
                              isOliveAccent ? 'font-light text-[#383D2B]' : 'font-normal text-[#211F1B]'
                            } ${isDimmed ? 'opacity-30' : 'opacity-100'} ${
                              isHovered ? '-translate-y-0.5 text-[#211F1B]' : 'translate-y-0'
                            }`}
                          >
                            {service}
                            <span
                              aria-hidden="true"
                              className={`block h-px bg-[#383D2B] mt-1.5 origin-left transition-transform duration-300 ${
                                isHovered ? 'scale-x-100' : 'scale-x-0'
                              }`}
                            />
                          </span>

                          {/* Minimal orbital diamond hairline separator */}
                          <span
                            aria-hidden="true"
                            className={`w-2 h-2 border border-[#383D2B]/40 rotate-45 shrink-0 transition-opacity duration-300 ${
                              isDimmed ? 'opacity-20' : 'opacity-80'
                            }`}
                          />
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Screen-reader & reduced-motion accessible complete list */}
      <ul className="sr-only">
        {WHAT_WE_DO_SERVICES.map((service) => (
          <li key={service}>{service}</li>
        ))}
      </ul>
    </section>
  );
};
