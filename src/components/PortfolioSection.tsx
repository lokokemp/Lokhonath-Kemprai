import React, { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { StarburstIcon } from './StarburstIcon';
import { Project } from '../types';
import { ArrowUpRight, Copy, Check, X, ExternalLink, FileText } from 'lucide-react';
import { PdfPresentationModal } from './PdfPresentationModal';
import { ProjectDetailModal } from './ProjectDetailModal';

export const PortfolioSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [displayedLink, setDisplayedLink] = useState<{
    title: string;
    url: string;
    subtitle?: string;
  } | null>(null);
  const [activePdf, setActivePdf] = useState<{
    url: string;
    title: string;
  } | null>(null);
  const [activeCaseStudy, setActiveCaseStudy] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);

  const filters = [
    { id: 'all', label: 'ALL WORK', count: PROJECTS.length },
    { id: 'ui-ux', label: 'UI/UX', count: PROJECTS.filter(p => p.categorySlug === 'ui-ux').length },
    { id: 'branding', label: 'BRANDING', count: PROJECTS.filter(p => p.categorySlug === 'branding').length },
  ].filter(f => f.count > 0);

  const filteredProjects = activeFilter === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => p.categorySlug === activeFilter);

  const handleProjectClick = (project: Project, e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
    }
    if (project.pdfUrl) {
      setActivePdf({
        url: project.pdfUrl,
        title: project.title
      });
      try {
        window.open(project.pdfUrl, '_blank', 'noopener,noreferrer');
      } catch {
        // Modal handles display seamlessly
      }
      return;
    }
    if (project.link) {
      setDisplayedLink({
        title: project.title,
        subtitle: project.subtitle,
        url: project.link
      });
      setCopied(false);
      try {
        window.open(project.link, '_blank', 'noopener,noreferrer');
      } catch {
        // Handled via displayed dialog
      }
      return;
    }
    setActiveCaseStudy(project);
  };

  return (
    <section id="work" className="py-20 md:py-28 border-b border-[#111111]/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Headline & Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div>
            <span className="text-xs font-mono tracking-widest text-[#F04432] block mb-2 uppercase">
              CASE STUDIES & EXPERIMENTS
            </span>
            <h3 className="font-display font-black text-3xl sm:text-5xl md:text-6xl tracking-tight text-[#111111]">
              TACTILE PRODUCTS & IDENTITIES
            </h3>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-4 py-2 text-xs font-mono font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer border ${
                    isActive
                      ? 'bg-[#111111] text-white border-[#111111]'
                      : 'bg-transparent text-[#111111]/70 border-[#111111]/20 hover:border-[#111111] hover:text-[#111111]'
                  }`}
                >
                  <span>{filter.label}</span>
                  <span className={`ml-2 text-[10px] ${isActive ? 'text-[#F04432]' : 'text-[#111111]/40'}`}>
                    ({filter.count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Project Showcase: Asymmetrical layouts */}
        <div className="space-y-20 md:space-y-28">
          {filteredProjects.map((project, idx) => {
            const isEven = idx % 2 === 0;

            if (project.layoutType === 'full-width') {
              const targetUrl = project.link || 'https://www.behance.net/gallery/237205687/Recurra-Active-Recurring-Payments-Manager';
              // Full-width panoramic layout
              return (
                <article
                  key={project.id}
                  className="border-2 border-[#111111] bg-white relative overflow-hidden transition-transform duration-300 hover:scale-[1.015] cursor-pointer group/panoramic"
                >
                  <a
                    href={targetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} on Behance`}
                    className="block w-full focus:outline-none"
                  >
                    {/* Top bar with metadata */}
                    <div className="bg-[#111111] text-white px-6 py-3 flex items-center justify-between font-mono text-xs tracking-wider">
                      <div className="flex items-center gap-3">
                        <span className="text-[#F04432] font-bold">{project.number}</span>
                        <span className="text-white/40">/</span>
                        <span className="uppercase">{project.category}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="hidden sm:inline text-white/60">{project.client}</span>
                        <span className="font-bold">{project.year}</span>
                      </div>
                    </div>

                    {/* Wide Panoramic Image */}
                    <div className="relative aspect-21/9 md:aspect-16/7 w-full overflow-hidden bg-[#DDDAD4]">
                      <img
                        src={project.image}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover grayscale contrast-115 transition-all duration-700 group-hover/panoramic:scale-105 group-hover/panoramic:grayscale-0"
                      />
                    </div>
                  </a>
                </article>
              );
            }

            // Alternating 2-column editorial layouts (image-left or image-right)
            return (
              <article
                key={project.id}
                className="border-2 border-[#111111] bg-white transition-all duration-300"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* Image container */}
                  {!project.pdfUrl && project.link ? (
                    <div
                      className={`lg:col-span-7 relative overflow-hidden bg-[#DDDAD4] min-h-[340px] md:min-h-[460px] cursor-pointer group/card ${
                        isEven ? 'lg:order-1 border-b lg:border-b-0 lg:border-r border-[#111111]' : 'lg:order-2 border-b lg:border-b-0 lg:border-l border-[#111111]'
                      }`}
                    >
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} on Behance`}
                        className="block w-full h-full relative focus:outline-none"
                      >
                        <img
                          src={project.image}
                          alt={project.title}
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            if (project.id === 'project-02') {
                              (e.currentTarget as HTMLImageElement).src = '/hill-zing-cover.jpg';
                            }
                          }}
                          title="Click to view project on Behance"
                          className="w-full h-full object-cover grayscale contrast-115 transition-all duration-500 ease-out group-hover/card:scale-105 group-hover/card:grayscale-0 cursor-pointer"
                        />

                        {/* Corner Crosshairs */}
                        <div className="absolute top-3 left-3 text-xs font-mono font-bold text-white drop-shadow-md z-10 select-none">+</div>
                        <div className="absolute top-3 right-3 text-xs font-mono font-bold text-white drop-shadow-md z-10 select-none">+</div>

                        {/* Floating badge */}
                        <div className="absolute top-4 left-4 z-10 bg-[#111111] text-white px-3 py-1 font-mono text-[11px] uppercase tracking-wider">
                          {project.category}
                        </div>

                        {/* Hover Link Callout */}
                        <div className="absolute bottom-4 right-4 z-10 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 bg-[#111111] text-white px-3 py-1.5 font-mono text-xs flex items-center gap-1.5 border border-white/20">
                          <span>VIEW ON BEHANCE</span>
                          <ArrowUpRight size={13} className="text-[#F04432]" />
                        </div>
                      </a>
                    </div>
                  ) : (
                    <div
                      onClick={(e) => handleProjectClick(project, e)}
                      className={`lg:col-span-7 relative overflow-hidden bg-[#DDDAD4] min-h-[340px] md:min-h-[460px] cursor-pointer group/card ${
                        isEven ? 'lg:order-1 border-b lg:border-b-0 lg:border-r border-[#111111]' : 'lg:order-2 border-b lg:border-b-0 lg:border-l border-[#111111]'
                      }`}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          handleProjectClick(project);
                        }
                      }}
                      aria-label={`View ${project.title} link`}
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        onClick={(e) => handleProjectClick(project, e)}
                        onError={(e) => {
                          if (project.id === 'project-02') {
                            (e.currentTarget as HTMLImageElement).src = '/hill-zing-cover.jpg';
                          }
                        }}
                        title={project.pdfUrl ? 'Click to open PDF presentation' : 'Click to view project'}
                        className="w-full h-full object-cover grayscale contrast-115 transition-all duration-700 group-hover/card:scale-105 group-hover/card:grayscale-0 cursor-pointer"
                      />

                      {/* Corner Crosshairs */}
                      <div className="absolute top-3 left-3 text-xs font-mono font-bold text-white drop-shadow-md z-10 select-none">+</div>
                      <div className="absolute top-3 right-3 text-xs font-mono font-bold text-white drop-shadow-md z-10 select-none">+</div>

                      {/* Floating badge */}
                      <div className="absolute top-4 left-4 z-10 bg-[#111111] text-white px-3 py-1 font-mono text-[11px] uppercase tracking-wider">
                        {project.category}
                      </div>

                      {/* Hover Link / PDF Callout */}
                      <div className="absolute bottom-4 right-4 z-10 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 bg-[#111111] text-white px-3 py-1.5 font-mono text-xs flex items-center gap-1.5 border border-white/20">
                        {project.pdfUrl ? (
                          <>
                            <FileText size={13} className="text-[#F04432]" />
                            <span>OPEN PDF</span>
                          </>
                        ) : (
                          <>
                            <span>VIEW CASE STUDY</span>
                            <ArrowUpRight size={13} className="text-[#F04432]" />
                          </>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Text & Metadata Container */}
                  <div
                    className={`lg:col-span-5 p-6 sm:p-8 md:p-10 flex flex-col justify-between ${
                      isEven ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div>
                      {/* Project Index & Year */}
                      <div className="flex items-center justify-between font-mono text-xs text-[#111111]/60 pb-4 mb-6 border-b border-[#111111]/15">
                        <span className="font-bold text-[#F04432]">REF. {project.number}</span>
                        <span>{project.year} // {project.client}</span>
                      </div>

                      {/* Title */}
                      <h4 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-[#111111] tracking-tight leading-[1.08] mb-4">
                        {project.title}
                      </h4>

                      {/* Subtitle */}
                      <p className="text-sm md:text-base text-[#111111]/80 leading-relaxed mb-6 font-normal">
                        {project.shortDescription}
                      </p>

                      {/* Tech Pills */}
                      <div className="flex flex-wrap gap-1.5 mb-8">
                        {project.tools.slice(0, 4).map((tool, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 bg-[#111111]/5 border border-[#111111]/10 font-mono text-[11px] text-[#111111]/80"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Status Indicator & Click Action */}
                    <div className="pt-6 border-t border-[#111111]/15 flex items-center justify-between">
                      <span className="font-mono text-xs text-[#111111]/60 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#F04432]" />
                        {project.pdfUrl ? 'PDF BRAND PRESENTATION' : project.link ? 'PROJECT SHOWCASE' : 'UI/UX CASE STUDY'}
                      </span>
                      {!project.pdfUrl && project.link ? (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#111111] text-white font-mono text-xs hover:bg-[#F04432] transition-colors cursor-pointer"
                        >
                          <span>VIEW LINK</span>
                          <ArrowUpRight size={12} />
                        </a>
                      ) : (
                        <button
                          onClick={() => handleProjectClick(project)}
                          className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#111111] text-white font-mono text-xs hover:bg-[#F04432] transition-colors cursor-pointer"
                        >
                          {project.pdfUrl ? (
                            <>
                              <span>OPEN PDF</span>
                              <FileText size={12} className="text-[#F04432]" />
                            </>
                          ) : (
                            <>
                              <span>CASE STUDY</span>
                              <ArrowUpRight size={12} />
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Link Display Modal Overlay */}
      {displayedLink && (
        <div
          className="fixed inset-0 z-50 bg-[#111111]/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setDisplayedLink(null)}
        >
          <div
            className="bg-white border-2 border-[#111111] shadow-2xl w-full max-w-xl p-6 sm:p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#111111]/15">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#F04432]" />
                <span className="font-mono text-xs uppercase tracking-wider text-[#111111] font-bold">
                  PROJECT LINK // BEHANCE SHOWCASE
                </span>
              </div>
              <button
                onClick={() => setDisplayedLink(null)}
                className="p-1 text-[#111111] hover:text-[#F04432] transition-colors cursor-pointer"
                aria-label="Close dialog"
              >
                <X size={20} />
              </button>
            </div>

            {/* Title & Subtitle */}
            <h4 className="font-display font-black text-2xl text-[#111111] mb-2 leading-tight">
              {displayedLink.title}
            </h4>
            {displayedLink.subtitle && (
              <p className="text-sm text-[#111111]/70 mb-5 leading-relaxed">
                {displayedLink.subtitle}
              </p>
            )}

            <div className="mb-2">
              <span className="font-mono text-[11px] text-[#111111]/60 uppercase tracking-wider block mb-1.5">
                Target URL:
              </span>
              {/* Displayed Link Box */}
              <div className="bg-[#111111]/5 border border-[#111111]/20 p-3 flex items-center justify-between gap-3 select-all">
                <a
                  href={displayedLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-[#111111] hover:text-[#F04432] underline break-all"
                >
                  {displayedLink.url}
                </a>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={displayedLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#111111] text-white font-mono text-xs uppercase tracking-wider hover:bg-[#F04432] transition-colors shadow-md"
              >
                <span>OPEN BEHANCE PROJECT</span>
                <ExternalLink size={15} />
              </a>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(displayedLink.url);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2500);
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#111111] bg-white text-[#111111] font-mono text-xs uppercase tracking-wider hover:bg-[#111111]/5 transition-colors cursor-pointer"
              >
                {copied ? <Check size={15} className="text-emerald-600" /> : <Copy size={15} />}
                <span>{copied ? 'COPIED TO CLIPBOARD' : 'COPY LINK'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
      {/* PDF Presentation Modal Overlay */}
      {activePdf && (
        <PdfPresentationModal
          isOpen={Boolean(activePdf)}
          onClose={() => setActivePdf(null)}
          pdfUrl={activePdf.url}
          projectTitle={activePdf.title}
        />
      )}
      {/* Case Study Detail Modal Overlay */}
      <ProjectDetailModal
        project={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
        onPrev={() => {
          if (!activeCaseStudy) return;
          const idx = filteredProjects.findIndex(p => p.id === activeCaseStudy.id);
          if (idx > 0) setActiveCaseStudy(filteredProjects[idx - 1]);
        }}
        onNext={() => {
          if (!activeCaseStudy) return;
          const idx = filteredProjects.findIndex(p => p.id === activeCaseStudy.id);
          if (idx >= 0 && idx < filteredProjects.length - 1) setActiveCaseStudy(filteredProjects[idx + 1]);
        }}
        hasPrev={activeCaseStudy ? filteredProjects.findIndex(p => p.id === activeCaseStudy.id) > 0 : false}
        hasNext={activeCaseStudy ? filteredProjects.findIndex(p => p.id === activeCaseStudy.id) < filteredProjects.length - 1 : false}
      />
    </section>
  );
};

