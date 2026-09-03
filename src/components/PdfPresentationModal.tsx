import React, { useState, useEffect } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Maximize2,
  Minimize2
} from 'lucide-react';

interface PdfPresentationModalProps {
  isOpen: boolean;
  onClose: () => void;
  pdfUrl: string;
  projectTitle: string;
}

export const PdfPresentationModal: React.FC<PdfPresentationModalProps> = ({
  isOpen,
  onClose,
  pdfUrl,
  projectTitle
}) => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const totalPages = 8;
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Close on Escape, navigate with Left/Right arrows
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' || e.key === ' ') {
        setCurrentPage((prev) => Math.min(prev + 1, totalPages));
      } else if (e.key === 'ArrowLeft') {
        setCurrentPage((prev) => Math.max(prev - 1, 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, totalPages, onClose]);

  if (!isOpen) return null;

  const handleNext = () => setCurrentPage((p) => Math.min(p + 1, totalPages));
  const handlePrev = () => setCurrentPage((p) => Math.max(p - 1, 1));

  return (
    <div
      className="fixed inset-0 z-50 bg-[#111111]/90 backdrop-blur-md flex flex-col items-center justify-center p-2 sm:p-4 md:p-6 select-none animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className={`bg-[#111111] border-2 border-white/20 shadow-2xl flex flex-col w-full transition-all duration-300 ${
          isFullscreen ? 'h-full max-w-none' : 'max-w-6xl max-h-[92vh] rounded-none'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar */}
        <div className="bg-[#181818] border-b border-white/10 px-4 py-3 flex items-center justify-between text-white font-mono text-xs">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F04432] animate-pulse" />
              <span className="font-bold tracking-wider uppercase text-white">
                {projectTitle}
              </span>
            </div>
            <span className="text-white/30 hidden sm:inline">//</span>
            <span className="text-white/60 hidden sm:inline">BRAND PRESENTATION PDF</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            {/* Page Counter */}
            <div className="bg-white/10 px-3 py-1 rounded font-mono text-xs tracking-wider text-white/90">
              SLIDE <span className="text-[#F04432] font-bold">{currentPage}</span> / {totalPages}
            </div>

            {/* Open / Download PDF */}
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-[#F04432] hover:text-white text-white/90 text-xs font-mono transition-colors"
              title="Open raw PDF document in new browser tab"
            >
              <ExternalLink size={13} />
              <span className="hidden md:inline">OPEN PDF</span>
            </a>

            <a
              href={pdfUrl}
              download="hill-zing-brand-presentation.pdf"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white hover:text-[#111111] text-white/90 text-xs font-mono transition-colors"
              title="Download presentation PDF file"
            >
              <Download size={13} />
              <span className="hidden md:inline">DOWNLOAD</span>
            </a>

            {/* Fullscreen Toggle */}
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-1.5 text-white/70 hover:text-white hover:bg-white/10 transition-colors"
              title="Toggle Fullscreen"
            >
              {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
            </button>

            {/* Close */}
            <button
              onClick={onClose}
              className="p-1.5 text-white/70 hover:text-[#F04432] hover:bg-white/10 transition-colors"
              title="Close Presentation (Esc)"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Main Presentation Slide Viewport */}
        <div className="relative flex-1 bg-[#222222] overflow-hidden flex items-center justify-center p-3 sm:p-6 md:p-8">
          {/* Slide Container (16:9 Aspect Ratio) */}
          <div className="w-full max-w-5xl aspect-16/9 bg-white shadow-2xl overflow-hidden relative border border-white/10 flex flex-col justify-between">
            {/* Page 1: Cover */}
            {currentPage === 1 && (
              <div className="w-full h-full bg-[#475C35] relative overflow-hidden flex items-center justify-center">
                <img
                  src="https://i.ibb.co/Tx5g26kZ/gfdsa-page-0001.jpg"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = '/hill-zing-cover.jpg';
                  }}
                  alt="Hill Zing Brand Presentation Cover"
                  className="w-full h-full object-cover select-none"
                />
              </div>
            )}

            {/* Page 2: Brand Name, Tagline & Overview */}
            {currentPage === 2 && (
              <div className="w-full h-full bg-[#FAF9F5] p-6 sm:p-10 flex flex-col justify-between text-[#111111]">
                {/* Visual Header Mockup Grid */}
                <div className="grid grid-cols-4 gap-3">
                  {[
                    { title: 'Haflong Classic Pickles', tag: 'Handmade Jars' },
                    { title: 'Dried Fish & Anchovy', tag: 'Traditional Pouch' },
                    { title: 'Spicy Shrimp Chutney', tag: 'Artisanal Oil' },
                    { title: 'Crushed Bhut Jolokia', tag: 'Pure Heat' }
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="bg-[#475C35] text-white p-4 h-28 sm:h-32 flex flex-col justify-between border border-[#111111]/20 shadow-sm"
                    >
                      <span className="font-mono text-[10px] text-[#FFC857] uppercase tracking-wider">
                        {item.tag}
                      </span>
                      <h5 className="font-display font-bold text-sm sm:text-base leading-tight">
                        {item.title}
                      </h5>
                    </div>
                  ))}
                </div>

                {/* Content Split */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pt-6 border-t border-[#111111]/15">
                  <div className="md:col-span-5 space-y-6">
                    <div>
                      <span className="font-mono text-xs text-[#111111]/50 uppercase tracking-wider block mb-1">
                        Brand Name
                      </span>
                      <h3 className="font-display font-black text-3xl sm:text-4xl text-[#111111]">
                        Hill Zing
                      </h3>
                    </div>
                    <div>
                      <span className="font-mono text-xs text-[#111111]/50 uppercase tracking-wider block mb-1">
                        Tagline
                      </span>
                      <p className="font-sans font-semibold text-lg text-[#F26A21]">
                        From the Hill that gives you Zing
                      </p>
                    </div>
                  </div>

                  <div className="md:col-span-7">
                    <span className="font-mono text-xs text-[#111111]/50 uppercase tracking-wider block mb-2 font-bold">
                      Overview
                    </span>
                    <p className="text-sm sm:text-base text-[#111111]/80 leading-relaxed">
                      Hill Zing is a pickle brand hailing from the scenic hills of Haflong, bringing the handcrafted flavors of Northeast India to every jar. Each batch is small, carefully made, and packed with authentic taste — from fiery King Chili to flavor-rich Prawn, Anchovy, Chicken, Mixed Vegetable, and Chili pickles.
                    </p>
                    <p className="text-xs sm:text-sm text-[#111111]/70 leading-relaxed mt-3">
                      By sourcing ingredients from local farms, Hill Zing not only ensures freshness and quality but also supports the hard work of regional farmers, delivering pure, artisanal goodness with every bite.
                    </p>
                  </div>
                </div>

                <div className="flex justify-end font-mono text-xs text-[#111111]/40 pt-2">
                  PAGE 02
                </div>
              </div>
            )}

            {/* Page 3: Moodboard */}
            {currentPage === 3 && (
              <div className="w-full h-full bg-[#475C35] text-white p-6 sm:p-10 flex flex-col justify-between">
                <div className="text-center pb-4 border-b border-white/20">
                  <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight text-white">
                    Moodboard
                  </h2>
                </div>

                <div className="grid grid-cols-2 gap-6 my-auto">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3.5 bg-white/10 border border-white/15">
                      <span className="font-mono text-sm font-semibold tracking-wider">Shamtho</span>
                      <span className="font-mono text-xs text-white/60">Traditional Wooden Pestle</span>
                    </div>
                    <div className="flex items-center justify-between p-3.5 bg-white/10 border border-white/15">
                      <span className="font-mono text-sm font-semibold tracking-wider">Shamtho</span>
                      <span className="font-mono text-xs text-white/60">Stone Grinding Mortar</span>
                    </div>
                    <div className="flex items-center justify-between p-3.5 bg-white/10 border border-white/15">
                      <span className="font-mono text-sm font-semibold tracking-wider">Dikhangkra</span>
                      <span className="font-mono text-xs text-white/60">Cane Harvesting Basket</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3.5 bg-white/10 border border-white/15">
                      <span className="font-mono text-sm font-semibold tracking-wider">Design Pattern</span>
                      <span className="font-mono text-xs text-[#FFC857]">Dimasa Handwoven Textile</span>
                    </div>
                    <div className="flex items-center justify-between p-3.5 bg-white/10 border border-white/15">
                      <span className="font-mono text-sm font-semibold tracking-wider">Hill</span>
                      <span className="font-mono text-xs text-emerald-300">Haflong Misty Ridges</span>
                    </div>
                    <div className="flex items-center justify-between p-3.5 bg-white/10 border border-white/15">
                      <span className="font-mono text-sm font-semibold tracking-wider">Bhut jolokia</span>
                      <span className="font-mono text-xs text-[#F26A21]">King Chili & Ghost Pepper</span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between font-mono text-xs text-white/40 pt-2 border-t border-white/10">
                  <span>CULTURAL HERITAGE ROOTS</span>
                  <span>PAGE 03</span>
                </div>
              </div>
            )}

            {/* Page 4: Logo Exploration */}
            {currentPage === 4 && (
              <div className="w-full h-full bg-[#FAF9F5] p-6 sm:p-10 flex flex-col justify-between text-[#111111]">
                <div className="grid grid-cols-4 gap-4 flex-1 items-center">
                  {/* Exploration 1 */}
                  <div className="bg-white border-2 border-[#111111]/20 p-5 h-64 flex flex-col items-center justify-center text-center shadow-sm">
                    <div className="w-16 h-12 border-2 border-emerald-700 rounded-lg flex items-center justify-center mb-4">
                      <span className="font-mono text-[10px] text-emerald-800 font-bold">ECO EMBLEM</span>
                    </div>
                    <span className="font-display font-bold text-lg text-emerald-900">Hill Zing</span>
                    <span className="font-mono text-[10px] text-[#111111]/50 mt-2">Exploration 01</span>
                  </div>

                  {/* Exploration 2 */}
                  <div className="bg-[#F7D446] border-2 border-[#111111] p-5 h-64 flex flex-col items-center justify-center text-center shadow-sm">
                    <span className="font-display font-black text-2xl text-[#111111] tracking-tight uppercase">
                      HILL<br />ZING
                    </span>
                    <span className="font-mono text-[10px] text-[#111111]/70 mt-3 font-bold">
                      Badge Monogram
                    </span>
                  </div>

                  {/* Exploration 3 */}
                  <div className="bg-white border-2 border-[#111111]/20 p-5 h-64 flex flex-col items-center justify-center text-center shadow-sm">
                    <div className="w-10 h-14 bg-emerald-800 rounded-t-md mb-4" />
                    <span className="font-display font-bold text-lg text-[#111111]">Hill Zing</span>
                    <span className="font-mono text-[10px] text-[#111111]/50 mt-2">Jar Silhouette</span>
                  </div>

                  {/* Exploration 4: Final */}
                  <div className="bg-[#FAF0EA] border-2 border-[#F26A21] p-5 h-64 flex flex-col items-center justify-center text-center shadow-md relative">
                    <span className="absolute top-2 right-2 px-2 py-0.5 bg-[#F26A21] text-white font-mono text-[9px] font-bold">
                      SELECTED
                    </span>
                    <div className="w-10 h-10 bg-[#F26A21] rounded-sm mb-3 flex items-center justify-center text-white font-black text-sm">
                      H
                    </div>
                    <span className="font-display font-black text-xl text-[#F26A21]">
                      Hill Zing
                    </span>
                    <span className="font-mono text-[10px] text-[#F26A21] mt-2 font-bold">
                      Final Brandmark
                    </span>
                  </div>
                </div>

                <div className="text-center pt-4 border-t border-[#111111]/15">
                  <h3 className="font-display font-black text-2xl text-[#111111] tracking-tight">
                    Logo Exploration
                  </h3>
                </div>
              </div>
            )}

            {/* Page 5: Logo Anatomy */}
            {currentPage === 5 && (
              <div className="w-full h-full bg-[#475C35] text-white p-6 sm:p-10 flex flex-col justify-between">
                <div className="flex items-center justify-between pb-4 border-b border-white/20">
                  <h2 className="font-display font-black text-3xl sm:text-4xl text-white">
                    Logo Philosophy & Anatomy
                  </h2>
                  <span className="font-mono text-xs text-[#FFC857]">DECONSTRUCTION</span>
                </div>

                <div className="grid grid-cols-12 gap-6 items-center my-auto">
                  {/* Left: Large Logo */}
                  <div className="col-span-5 flex flex-col items-center justify-center p-4">
                    <div className="w-8 h-12 bg-[#F26A21] rounded-t mb-1 transform -rotate-12" />
                    <div className="w-32 h-6 bg-[#F26A21] rounded mb-3" />
                    <div className="relative w-36 h-36 bg-[#F26A21] rounded-lg flex items-center justify-center shadow-2xl">
                      <div className="w-0 h-0 border-l-[18px] border-l-transparent border-r-[18px] border-r-transparent border-b-[30px] border-b-[#475C35]" />
                      <div className="absolute bottom-0 w-10 h-10 bg-[#475C35]" />
                    </div>
                  </div>

                  {/* Right: Explanatory Callouts */}
                  <div className="col-span-7 space-y-3 font-sans text-sm">
                    {[
                      'It represents the stem as well as the jar lid',
                      'It resembles the body of chili as well as the letter H',
                      'The overall shape creates the look of a traditional pickle jar',
                      'The central triangle represents the seed as well as the Hill / Zing',
                      'The color orange indicates spice level, heat, and warmth'
                    ].map((text, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 p-2.5 bg-white/10 border-l-4 border-[#F26A21]"
                      >
                        <span className="font-mono text-xs font-bold text-[#FFC857] shrink-0">
                          0{i + 1}
                        </span>
                        <span className="font-medium text-white/90 text-xs sm:text-sm">
                          {text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between font-mono text-xs text-white/40 pt-2 border-t border-white/10">
                  <span>SEMANTIC GEOMETRY</span>
                  <span>PAGE 05</span>
                </div>
              </div>
            )}

            {/* Page 6: Illustrations */}
            {currentPage === 6 && (
              <div className="w-full h-full bg-[#FAF9F5] p-6 sm:p-10 flex flex-col justify-between text-[#111111]">
                <div className="grid grid-cols-3 gap-6 flex-1 items-center">
                  <div className="bg-white border-2 border-[#111111]/15 p-6 h-72 flex flex-col justify-between items-center text-center shadow-sm">
                    <div className="w-24 h-24 rounded-full bg-[#475C35]/15 flex items-center justify-center text-4xl">
                      🥒
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-base text-[#111111]">
                        Handcrafted Cucumber Dill
                      </h4>
                      <p className="text-xs text-[#111111]/60 mt-1">Artisanal glass preservation</p>
                    </div>
                  </div>

                  <div className="bg-[#FFF5F2] border-2 border-[#F26A21] p-6 h-72 flex flex-col justify-between items-center text-center shadow-md">
                    <div className="w-24 h-24 rounded-full bg-[#F26A21]/20 flex items-center justify-center text-4xl">
                      🌶️
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-base text-[#F26A21]">
                        King Chili Reserve Jar
                      </h4>
                      <p className="text-xs text-[#111111]/60 mt-1">Single-origin Haflong chili oil</p>
                    </div>
                  </div>

                  <div className="bg-white border-2 border-[#111111]/15 p-6 h-72 flex flex-col justify-between items-center text-center shadow-sm">
                    <div className="w-24 h-24 rounded-full bg-emerald-100 flex items-center justify-center text-4xl">
                      🧺
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-base text-[#111111]">
                        Haflong Harvest Illustration
                      </h4>
                      <p className="text-xs text-[#111111]/60 mt-1">Farmer harvesting in misty hills</p>
                    </div>
                  </div>
                </div>

                <div className="text-center pt-4 border-t border-[#111111]/15">
                  <h3 className="font-display font-black text-2xl text-[#111111] tracking-tight">
                    Illustrations & Label Art
                  </h3>
                </div>
              </div>
            )}

            {/* Page 7: Packaging */}
            {currentPage === 7 && (
              <div className="w-full h-full bg-[#FAF9F5] p-6 sm:p-10 flex flex-col justify-between text-[#111111]">
                <div className="grid grid-cols-12 gap-6 flex-1 items-center">
                  {/* Flavor Labels */}
                  <div className="col-span-5 space-y-3">
                    <div className="bg-[#A0BE8C] text-white p-3.5 rounded shadow-sm flex items-center justify-between">
                      <div>
                        <span className="font-display font-bold text-base block">Hill Zing</span>
                        <span className="font-mono text-xs opacity-90">SWEET & SOUR</span>
                      </div>
                      <span className="font-mono text-[10px] bg-white/20 px-2 py-0.5 rounded">MILD</span>
                    </div>

                    <div className="bg-[#3C5F32] text-white p-3.5 rounded shadow-sm flex items-center justify-between border-2 border-[#F26A21]">
                      <div>
                        <span className="font-display font-bold text-base block">Hill Zing</span>
                        <span className="font-mono text-xs opacity-90">ORIGINAL FLAVOR</span>
                      </div>
                      <span className="font-mono text-[10px] bg-[#F26A21] px-2 py-0.5 rounded">HERITAGE</span>
                    </div>

                    <div className="bg-[#E1C355] text-white p-3.5 rounded shadow-sm flex items-center justify-between">
                      <div>
                        <span className="font-display font-bold text-base block">Hill Zing</span>
                        <span className="font-mono text-xs opacity-90">GARLIC FLAVOR</span>
                      </div>
                      <span className="font-mono text-[10px] bg-white/20 px-2 py-0.5 rounded">ZESTY</span>
                    </div>
                  </div>

                  {/* Wraparound Architecture */}
                  <div className="col-span-7 bg-[#E8F0EA] border border-[#475C35]/30 p-6 rounded h-full flex flex-col justify-between">
                    <div className="flex items-center justify-between font-mono text-xs text-[#475C35] font-bold pb-2 border-b border-[#475C35]/20">
                      <span>WRAPAROUND PACKAGING ARCHITECTURE</span>
                      <span>NET WT. 250G</span>
                    </div>
                    <div className="text-center py-6">
                      <h4 className="font-display font-black text-2xl text-[#3C5F32]">
                        Chillie Pickle — Artisanal Jar Wrap
                      </h4>
                      <p className="font-sans text-xs text-[#111111]/70 max-w-sm mx-auto mt-2">
                        Features traditional bamboo basket illustration, harvest landscape, bilingual ingredient listing, and organic nutrition specifications.
                      </p>
                    </div>
                    <div className="flex justify-between items-center font-mono text-[10px] text-[#111111]/50 pt-2 border-t border-[#475C35]/20">
                      <span>FSSAI CERTIFIED</span>
                      <span>100% REGIONAL FARMERS SOURCED</span>
                    </div>
                  </div>
                </div>

                <div className="text-center pt-4 border-t border-[#111111]/15">
                  <h3 className="font-display font-black text-2xl text-[#111111] tracking-tight">
                    Packaging Architecture
                  </h3>
                </div>
              </div>
            )}

            {/* Page 8: The end */}
            {currentPage === 8 && (
              <div className="w-full h-full bg-[#FAF9F5] flex flex-col justify-between text-[#111111]">
                {/* Torn Green Top Ridge */}
                <div className="h-20 bg-[#475C35] relative">
                  <div className="absolute -bottom-3 left-0 right-0 h-6 bg-[#FAF9F5] transform -skew-y-1" />
                </div>

                <div className="flex flex-col items-center justify-center p-8 my-auto text-center">
                  <h2 className="font-display font-black text-5xl sm:text-6xl text-[#111111] tracking-tight mb-6">
                    The end
                  </h2>
                  <div className="space-y-2 font-mono text-sm sm:text-base text-[#111111]/80">
                    <a
                      href="mailto:lokhonathkemprai17@gmail.com"
                      className="block hover:text-[#F04432] transition-colors font-medium underline"
                    >
                      lokhonathkemprai17@gmail.com
                    </a>
                    <p className="text-[#111111]/60">+91 80111 48550</p>
                  </div>

                  <div className="mt-8 flex items-center gap-3">
                    <a
                      href={pdfUrl}
                      download="hill-zing-brand-presentation.pdf"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#111111] text-white font-mono text-xs uppercase tracking-wider hover:bg-[#F04432] transition-colors"
                    >
                      <Download size={14} />
                      <span>DOWNLOAD COMPLETE PDF</span>
                    </a>
                  </div>
                </div>

                <div className="p-4 bg-[#111111] text-white font-mono text-xs flex items-center justify-between">
                  <span>HILL ZING // ARTISANAL BRAND PRESENTATION</span>
                  <span>HAFLONG, DIMA HASAO</span>
                </div>
              </div>
            )}
          </div>

          {/* Prev / Next Slide Overlays */}
          {currentPage > 1 && (
            <button
              onClick={handlePrev}
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-3 bg-[#111111]/80 hover:bg-[#F04432] text-white border border-white/20 transition-all rounded-full cursor-pointer shadow-xl"
              aria-label="Previous Slide"
            >
              <ChevronLeft size={22} />
            </button>
          )}

          {currentPage < totalPages && (
            <button
              onClick={handleNext}
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-3 bg-[#111111]/80 hover:bg-[#F04432] text-white border border-white/20 transition-all rounded-full cursor-pointer shadow-xl"
              aria-label="Next Slide"
            >
              <ChevronRight size={22} />
            </button>
          )}
        </div>

        {/* Bottom Thumbnail Strip */}
        <div className="bg-[#181818] border-t border-white/10 px-4 py-3 flex items-center justify-between gap-3 overflow-x-auto">
          <div className="flex items-center gap-2 font-mono text-[11px] text-white/50 shrink-0">
            <FileText size={14} className="text-[#F04432]" />
            <span>SLIDES:</span>
          </div>

          <div className="flex items-center gap-2">
            {Array.from({ length: totalPages }).map((_, idx) => {
              const pageNum = idx + 1;
              const isActive = pageNum === currentPage;
              return (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`px-3 py-1 font-mono text-xs border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#F04432] text-white border-[#F04432] font-bold'
                      : 'bg-white/5 text-white/60 border-white/10 hover:border-white/40 hover:text-white'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}
          </div>

          <div className="font-mono text-[11px] text-white/40 hidden sm:block shrink-0">
            Use <kbd className="px-1.5 py-0.5 bg-white/10 text-white rounded">←</kbd> <kbd className="px-1.5 py-0.5 bg-white/10 text-white rounded">→</kbd> to navigate
          </div>
        </div>
      </div>
    </div>
  );
};
