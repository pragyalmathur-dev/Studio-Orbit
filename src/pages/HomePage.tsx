import React, { useState } from 'react';
import { HeroVideo } from '../components/HeroVideo';
import { ProjectModal } from '../components/ProjectModal';
import { WhatWeDoMarquee } from '../components/WhatWeDoMarquee';
import {
  SELECTED_PROJECTS,
  STUDIO_CONFIG,
  SelectedProject,
} from '../data/studioContent';
import { ArrowUpRight } from 'lucide-react';
import aboutDesignStudio from '../assets/images/about_design_studio_1796035268984.jpg';
import selectedWorkEditorial from '../assets/images/selected_work_editorial_1796037917601.jpg';
import { SectionId } from '../components/Navigation';

interface HomePageProps {
  onSelectSection: (sectionId: SectionId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onSelectSection }) => {
  const [selectedProject, setSelectedProject] = useState<SelectedProject | null>(null);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const [aboutImgError, setAboutImgError] = useState(false);
  const [workHeroImgError, setWorkHeroImgError] = useState(false);

  const handleScrollToCollection = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById('project-collection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full bg-[#F4F0E8] text-[#211F1B]">
      {/* 1. FULL-WIDTH PHOTOGRAPHIC HERO */}
      <HeroVideo onNavigateToWork={() => onSelectSection('selected-work')} />

      {/* 2. ABOUT US — 50/50 EDITORIAL SPLIT */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="w-full bg-[#F4F0E8] scroll-mt-16 md:scroll-mt-20 border-t border-[#211F1B]/10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch">
          {/* Left on desktop / Below copy on mobile: Sunlit Creative Design Studio Workspace */}
          <div className="order-2 lg:order-1 bg-[#EBE5D9] overflow-hidden min-h-[300px] sm:min-h-[420px] lg:min-h-[580px]">
            {!aboutImgError ? (
              <img
                src={aboutDesignStudio}
                alt="Sunlit creative design studio worktable with open layout sketchbook, print proofs, muted olive color swatches, laptop, and portfolio monograph"
                referrerPolicy="no-referrer"
                onError={() => setAboutImgError(true)}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <div className="w-full h-full min-h-[320px] bg-[#E5DEC9] flex items-center justify-center p-12">
                <span className="font-serif text-2xl text-[#211F1B]/60">Studio Orbit</span>
              </div>
            )}
          </div>

          {/* Right on desktop / Top on mobile: Warm Ivory Editorial Text Panel */}
          <div className="order-1 lg:order-2 bg-[#F4F0E8] px-6 py-16 sm:px-12 sm:py-20 lg:px-16 xl:px-24 lg:py-24 flex flex-col justify-center">
            <div className="max-w-[500px]">
              {/* Label + thin rule */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#211F1B]">
                  ABOUT US
                </span>
                <span aria-hidden="true" className="w-10 h-px bg-[#211F1B]/40 shrink-0" />
              </div>

              <h2
                id="about-heading"
                className="text-[2.25rem] sm:text-[2.85rem] lg:text-[3.35rem] text-[#211F1B] font-light leading-[1.08] tracking-[-0.025em] mb-7"
              >
                A studio for brands with intent.
              </h2>

              <div className="space-y-4 text-[15px] sm:text-base text-[#211F1B]/85 leading-[1.68] font-normal mb-9">
                <p>
                  Studio Orbit is a design-forward creative studio focused on brand transformation, identity systems, and narrative motion design.
                </p>
                <p>
                  We believe a strong brand is built at the intersection of rigorous design discipline and compelling storytelling — constructing cohesive visual languages from typography and brand systems to dynamic motion assets that translate a brand’s core purpose into a memorable visual world.
                </p>
                <p>
                  Design craft is our foundation. We integrate modern AI tools into our design workflow to expand our visual exploration, build custom motion assets, and push narrative boundaries.
                </p>
              </div>

              <div>
                <a
                  href="#our-focus"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectSection('our-focus');
                  }}
                  className="group inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#211F1B] border-b border-[#211F1B] pb-1.5 hover:opacity-70 transition-opacity whitespace-nowrap"
                >
                  <span>WHAT WE DO</span>
                  <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.75] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHAT WE DO — KINETIC ORBITAL EDITORIAL SHOWCASE */}
      <WhatWeDoMarquee />

      {/* 4. OUR WORK — ASYMMETRICAL 37% / 63% SPLIT + IMAGE-LED CASE STUDY GRID */}
      <section
        id="selected-work"
        aria-labelledby="selected-work-heading"
        className="w-full bg-[#F4F0E8] scroll-mt-16 md:scroll-mt-20"
      >
        {/* Asymmetrical Split Introduction (37% Ivory Panel / 63% Featured Portfolio Photo) */}
        <div className="grid grid-cols-1 lg:grid-cols-[37%_63%] items-stretch">
          {/* Left 37% Text Panel */}
          <div className="bg-[#F4F0E8] px-6 py-16 sm:px-12 sm:py-20 lg:pl-[17.5%] lg:pr-12 lg:py-24 flex flex-col justify-center">
            <div className="flex items-center gap-4 mb-6">
              <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#211F1B]">
                OUR WORK
              </span>
              <span aria-hidden="true" className="w-10 h-px bg-[#211F1B]/40 shrink-0" />
            </div>

            <h2
              id="selected-work-heading"
              className="text-[2.5rem] sm:text-[3.25rem] lg:text-[3.85rem] text-[#211F1B] font-light leading-[1.04] tracking-[-0.025em] mb-9"
            >
              Selected<br className="hidden lg:inline" />{' '}
              Work.
            </h2>

            <div>
              <a
                href="#project-collection"
                onClick={handleScrollToCollection}
                className="group inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#211F1B] border-b border-[#211F1B] pb-1.5 hover:opacity-70 transition-opacity whitespace-nowrap"
              >
                <span>VIEW ALL PROJECTS</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.75] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Right 63% Editorial Brand Identity Showcase Photograph */}
          <a
            href="#project-collection"
            onClick={handleScrollToCollection}
            aria-label="Scroll to all Selected Work projects"
            className="group relative block w-full bg-[#EBE5D9] overflow-hidden min-h-[280px] sm:min-h-[400px] lg:min-h-[540px] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#383D2B] focus-visible:outline-offset-[-2px]"
          >
            {!workHeroImgError ? (
              <img
                src={selectedWorkEditorial}
                alt="Editorial brand identity deliverables including a matte olive packaging box, open art direction monograph, debossed stationery, and portfolio folder on sunlit travertine"
                referrerPolicy="no-referrer"
                onError={() => setWorkHeroImgError(true)}
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
              />
            ) : (
              <div className="w-full h-full min-h-[320px] flex items-center justify-center p-10 bg-[#E5DEC9]">
                <span className="text-3xl font-light text-[#211F1B]">Selected Work</span>
              </div>
            )}
          </a>
        </div>

        {/* Image-Led Case Study Grid */}
        <div
          id="project-collection"
          className="w-full px-6 md:px-[6.5%] py-20 lg:py-28 border-t border-[#211F1B]/12 scroll-mt-16 md:scroll-mt-20"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {SELECTED_PROJECTS.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col justify-between"
              >
                <div>
                  {/* Edge-to-edge Editorial Project Image */}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`View ${project.title} case study`}
                    className="block w-full aspect-[4/3] bg-[#EBE5D9] overflow-hidden mb-5 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#383D2B] focus-visible:outline-offset-2"
                  >
                    {project.imageUrl && !imgErrors[project.id] ? (
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setImgErrors((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-6 bg-[#E5DEC9]">
                        <span className="font-serif text-2xl text-[#211F1B]">
                          {project.title}
                        </span>
                      </div>
                    )}
                  </button>

                  {/* Unboxed Category Metadata */}
                  <span className="block text-[11px] uppercase tracking-[0.16em] text-[#57534B] mb-2">
                    {project.category}
                  </span>

                  {/* Project Title */}
                  <h3 className="font-serif text-[1.75rem] sm:text-[2rem] leading-[1.1] text-[#211F1B] font-normal mb-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-left hover:opacity-75 transition-opacity cursor-pointer"
                    >
                      {project.title}
                    </button>
                  </h3>

                  {/* Existing Case Study Summary */}
                  <div className="space-y-2.5 text-sm text-[#57534B] leading-[1.6] mb-6">
                    <p className="line-clamp-2">{project.brandChallenge}</p>
                    <p className="text-[#211F1B]/80 line-clamp-2">{project.whatChanged}</p>
                  </div>
                </div>

                {/* Underlined View More Action */}
                <div className="pt-4 border-t border-[#211F1B]/12">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="group/link inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#211F1B] border-b border-[#211F1B] pb-1 hover:opacity-70 transition-opacity cursor-pointer whitespace-nowrap"
                  >
                    <span>VIEW MORE</span>
                    <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.75] transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. DEEP OLIVE CONTACT SECTION */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="w-full bg-[#383D2B] text-[#F4F0E8] scroll-mt-16 md:scroll-mt-20"
      >
        <div className="w-full px-6 md:px-[6.5%] py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-end">
            {/* Left Oversized Serif Headline */}
            <div className="lg:col-span-7">
              <h2
                id="contact-heading"
                className="text-[2.85rem] sm:text-[3.85rem] lg:text-[4.65rem] text-[#F4F0E8] font-light leading-[1.02] tracking-[-0.03em]"
              >
                Let’s<br />
                Create<br />
                Together.
              </h2>
            </div>

            {/* Right Editorial Invitation & Direct Contact Details */}
            <div className="lg:col-span-5 lg:pl-12 pb-2">
              <span
                aria-hidden="true"
                className="block w-10 h-px bg-[#F4F0E8]/45 mb-7"
              />
              <p className="text-xl sm:text-2xl leading-[1.45] text-[#F4F0E8] font-light mb-6">
                We would love to learn more about your business. If you’d like to get in touch, please reach out to us at
              </p>

              <div className="space-y-2.5 mb-8">
                <div>
                  <a
                    href={`mailto:${STUDIO_CONFIG.email}`}
                    className="text-lg sm:text-xl text-[#F4F0E8] font-normal border-b border-[#F4F0E8]/45 hover:border-[#F4F0E8] pb-0.5 transition-colors inline-block"
                  >
                    {STUDIO_CONFIG.email}
                  </a>
                </div>
                <div>
                  <a
                    href={`tel:${STUDIO_CONFIG.phoneTel}`}
                    className="text-lg sm:text-xl text-[#F4F0E8] font-normal border-b border-[#F4F0E8]/45 hover:border-[#F4F0E8] pb-0.5 transition-colors inline-block tabular-nums"
                  >
                    {STUDIO_CONFIG.phoneFormatted}
                  </a>
                </div>
              </div>

              <a
                href={`mailto:${STUDIO_CONFIG.email}`}
                className="group inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F4F0E8] border-b border-[#F4F0E8] pb-1.5 hover:opacity-75 transition-opacity whitespace-nowrap"
              >
                <span>GET IN TOUCH</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.75] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study PDF Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onDiscussProject={() => {
            setSelectedProject(null);
            onSelectSection('contact');
          }}
        />
      )}
    </div>
  );
};
