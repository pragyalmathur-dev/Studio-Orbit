import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import heroStudioEditorial from '../assets/images/hero_studio_editorial_1796046202189.jpg';

interface HeroVideoProps {
  onNavigateToWork: () => void;
}

export const HeroVideo: React.FC<HeroVideoProps> = ({
  onNavigateToWork,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const handleExploreClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigateToWork();
  };

  return (
    <section
      id="hero"
      aria-label="Studio Orbit introduction"
      className="relative w-full bg-[#F4F0E8] overflow-hidden lg:min-h-[760px] xl:min-h-[840px] flex flex-col justify-center"
    >
      {/* Desktop Full-Bleed Background Still Photograph */}
      {!imgFailed && (
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 z-0 pointer-events-none"
        >
          <img
            src={heroStudioEditorial}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-center select-none"
          />
        </div>
      )}

      {/* Editorial Left-Aligned Content */}
      <div className="relative z-10 w-full px-6 md:px-[6.5%] pt-28 pb-12 md:pt-32 md:pb-14 lg:pt-36 lg:pb-28 xl:pt-44 xl:pb-32">
        <div className="max-w-[480px] lg:max-w-[430px] xl:max-w-[480px]">
          {/* Eyebrow with thin editorial rule */}
          <div className="flex items-center gap-4 mb-6 lg:mb-7">
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#211F1B]">
              A CREATIVE DESIGN STUDIO
            </span>
            <span aria-hidden="true" className="w-10 h-px bg-[#211F1B]/45 shrink-0" />
          </div>

          {/* Primary Display Headline (Single H1) */}
          <h1 className="text-[2.75rem] sm:text-[3.6rem] lg:text-[4.25rem] xl:text-[4.75rem] text-[#211F1B] font-light leading-[1.02] tracking-[-0.03em] mb-7 lg:mb-8">
            Ideas<br className="hidden lg:inline" />{' '}
            into<br className="hidden lg:inline" />{' '}
            Experience.
          </h1>

          {/* Two-paragraph Editorial Introduction */}
          <div className="space-y-4 text-[15px] sm:text-base text-[#211F1B]/90 leading-[1.65] font-normal mb-9 lg:mb-10 max-w-[480px]">
            <p>
              We bring together strategy, design and storytelling to shape brands and digital experiences. Our approach is rooted in curiosity, clarity and a belief that good design begins with understanding.
            </p>
            <p>
              We work across disciplines, turning ideas into thoughtful, distinct and enduring expressions.
            </p>
          </div>

          {/* Underlined Text CTA */}
          <div>
            <a
              href="#selected-work"
              onClick={handleExploreClick}
              className="group inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#211F1B] border-b border-[#211F1B] pb-1.5 hover:opacity-70 transition-opacity whitespace-nowrap"
            >
              <span>EXPLORE OUR WORK</span>
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.75] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Still Photograph Beneath Copy for Clean Readability at 375px and 768px */}
      {!imgFailed && (
        <div className="lg:hidden w-full aspect-[16/10] sm:aspect-[16/9] bg-[#EBE5D9] overflow-hidden">
          <img
            src={heroStudioEditorial}
            alt="Sunlit creative design studio interior with a travertine worktable, open editorial portfolio monograph, color swatches, olive packaging box, laptop, and linen-bound design books"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-right select-none"
          />
        </div>
      )}
    </section>
  );
};
