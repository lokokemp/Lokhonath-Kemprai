import React, { useState, useEffect } from 'react';
import { StarburstIcon } from './StarburstIcon';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { DESIGNER_INFO } from '../data/portfolioData';

interface NavigationProps {
  onContactClick: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({ onContactClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'WORK', href: '#work' },
    { label: 'EDUCATION', href: '#education' },
    { label: 'EXPERIENCE', href: '#experience' },
    { label: 'ABOUT', href: '#about' },
    { label: 'CONTACT', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        id="main-navigation"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#F3F1ED]/95 backdrop-blur-md border-b border-[#111111]/15 py-3 shadow-xs'
            : 'bg-transparent border-b border-transparent py-5 md:py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand / Logo */}
          <a
            href="#"
            className="flex items-center gap-2 group tracking-tight"
            aria-label="Lokho Portfolio Home"
          >
            <span className="font-display font-bold text-xl md:text-2xl tracking-tighter text-[#111111]">
              LOKHO.
            </span>
            <span className="transition-transform duration-500 group-hover:rotate-90">
              <StarburstIcon size={16} />
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 lg:gap-10" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-xs font-semibold tracking-widest text-[#111111]/70 hover:text-[#111111] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#F04432] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action & Status Indicator */}
          <div className="hidden lg:flex items-center gap-5">
            <div className="flex items-center gap-2 px-3 py-1 bg-[#111111]/5 border border-[#111111]/10 rounded-full text-[11px] font-medium tracking-wide">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F04432] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F04432]"></span>
              </span>
              <span className="text-[#111111]/80 uppercase">{DESIGNER_INFO.status}</span>
            </div>

            <button
              onClick={onContactClick}
              className="group relative inline-flex items-center gap-2 px-5 py-2.5 border border-[#111111] text-xs font-bold tracking-widest uppercase bg-transparent text-[#111111] hover:bg-[#111111] hover:text-white transition-all duration-300 cursor-pointer"
            >
              <span>LET'S TALK</span>
              <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={onContactClick}
              className="px-3 py-1.5 border border-[#111111] text-[11px] font-bold tracking-wider uppercase bg-transparent text-[#111111] active:bg-[#111111] active:text-white"
            >
              TALK
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#111111] hover:text-[#F04432] transition-colors focus:outline-hidden"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#111111]/60 backdrop-blur-xs md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="fixed inset-y-0 right-0 w-full max-w-xs bg-[#F3F1ED] p-6 shadow-2xl flex flex-col justify-between border-l border-[#111111]/20"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#111111]/15">
                <div className="flex items-center gap-2">
                  <span className="font-display font-bold text-xl text-[#111111]">LOKHO.</span>
                  <StarburstIcon size={14} />
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 text-[#111111] hover:text-[#F04432]"
                  aria-label="Close menu"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="py-4">
                <div className="flex items-center gap-2 mb-6 px-3 py-1.5 bg-[#111111]/5 border border-[#111111]/10 rounded-full text-[11px] font-medium">
                  <span className="h-2 w-2 rounded-full bg-[#F04432]"></span>
                  <span className="text-[#111111]/80 text-[10px] tracking-wider uppercase">{DESIGNER_INFO.status}</span>
                </div>

                <nav className="flex flex-col space-y-4">
                  {navLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="font-display font-bold text-2xl tracking-tight text-[#111111] hover:text-[#F04432] transition-colors py-1 flex items-center justify-between border-b border-[#111111]/10"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight size={18} className="text-[#111111]/40" />
                    </a>
                  ))}
                </nav>
              </div>
            </div>

            <div className="pt-6 border-t border-[#111111]/15">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onContactClick();
                }}
                className="w-full py-3.5 bg-[#111111] text-white text-xs font-bold tracking-widest uppercase hover:bg-[#F04432] transition-colors cursor-pointer"
              >
                START A PROJECT
              </button>
              <p className="text-[11px] text-[#111111]/60 mt-3 text-center">
                {DESIGNER_INFO.location} • {DESIGNER_INFO.remoteAvailability}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
