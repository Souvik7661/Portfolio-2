import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Journey', href: '#resume' },
  { name: 'Process', href: '#services' },
  { name: 'Work', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsVisible(window.scrollY > 200);
      setScrolled(window.scrollY > 350);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] pt-safe transition-all duration-500 ${
          !isVisible
            ? 'opacity-0 pointer-events-none -translate-y-4'
            : scrolled
            ? 'opacity-100 pointer-events-auto bg-[#FAF8F4]/92 backdrop-blur-md py-3 border-b border-[#E5E2DA] translate-y-0'
            : 'opacity-100 pointer-events-auto bg-transparent py-5 translate-y-0'
        }`}
      >
        <div className="flex items-center justify-between px-5 sm:px-8 md:px-12 max-w-6xl mx-auto w-full">
          {/* LEFT: Cursive / Handwritten Logo matching reel */}
          <a
            href="#intro"
            className="flex items-center gap-2.5 text-[#1B254B] select-none group py-1"
            aria-label="Souvik Kundu — Home"
          >
            <img
              src="/images/logo.png"
              alt="Souvik Kundu Logo"
              className="w-7 h-7 rounded-full object-cover border border-[#1B254B]/20 shadow-sm group-hover:scale-105 transition-transform"
            />
            <span className="font-calligraphy text-3xl leading-none text-[#1B254B] group-hover:opacity-75 transition-opacity">
              souvik
            </span>
          </a>

          {/* RIGHT NAV + PILL CTA */}
          <div className="hidden md:flex items-center gap-8">
            <nav className="flex items-center gap-7 text-[13px] font-medium">
              {NAV_LINKS.map(({ name, href }) => (
                <a
                  key={name}
                  href={href}
                  className="text-[#525866] hover:text-[#11131A] transition-colors"
                >
                  {name}
                </a>
              ))}
            </nav>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#11131A] hover:bg-[#1B254B] text-white text-xs font-medium transition-all duration-300 shadow-sm hover:scale-[1.03]"
            >
              <span>Let&apos;s talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMenuOpen(true)}
            className="md:hidden min-w-[44px] min-h-[44px] p-2.5 text-[#11131A] hover:opacity-70 transition-opacity focus:outline-none cursor-pointer flex items-center justify-center touch-manipulation"
            aria-label="Open Navigation Menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </header>

      {/* MOBILE FULLSCREEN OVERLAY MENU */}
      <div
        className={`fixed inset-0 z-[150] bg-[#FAF8F4]/98 backdrop-blur-xl flex flex-col pt-safe pb-safe pl-safe pr-safe transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation Overlay"
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#E5E2DA]">
          <div className="flex items-center gap-2.5">
            <img
              src="/images/logo.png"
              alt="Souvik Kundu Logo"
              className="w-8 h-8 rounded-full object-cover border border-[#1B254B]/20"
            />
            <span className="font-calligraphy text-3xl text-[#1B254B]">souvik</span>
          </div>

          <button
            onClick={() => setMenuOpen(false)}
            className="p-3 text-[#11131A] hover:opacity-70 transition-opacity focus:outline-none cursor-pointer flex items-center justify-center"
            aria-label="Close Navigation Menu"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex flex-col items-center justify-center flex-1 gap-6 px-6 py-4 overflow-y-auto">
          {NAV_LINKS.map(({ name, href }, i) => (
            <a
              key={name}
              href={href}
              onClick={() => setMenuOpen(false)}
              style={{
                transitionDelay: menuOpen ? `${100 + i * 60}ms` : '0ms',
              }}
              className={`font-calligraphy text-4xl text-[#11131A] hover:text-[#1B254B] py-1 transition-all duration-500 ${
                menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              {name}
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-6 inline-flex items-center gap-2 px-8 py-3.5 bg-[#11131A] text-white rounded-full font-medium text-sm shadow-lg hover:bg-[#1B254B] active:scale-95 transition-all"
          >
            <span>Let&apos;s talk</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </nav>

        <div className="py-4 text-center text-xs text-[#6B7280] border-t border-[#E5E2DA]">
          Souvik Kundu &bull; Design &amp; Engineering
        </div>
      </div>
    </>
  );
};
