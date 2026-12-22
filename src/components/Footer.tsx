import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Phone, ArrowUpRight, ShieldCheck, Scale, FileText } from 'lucide-react';

interface FooterProps {
  onOpenPrivacy?: () => void;
  onOpenTerms?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacy, onOpenTerms }) => {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="bg-[#F3F0E8] text-[#11131A] border-t border-[#E5E2DA] pt-16 pb-12 relative z-10 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 space-y-12">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-[#E5E2DA]">
          
          {/* Brand & Slogan (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo.png"
                alt="Souvik Kundu Logo"
                loading="lazy"
                decoding="async"
                className="w-9 h-9 rounded-full object-cover border border-[#1B254B]/20"
              />
              <span className="font-calligraphy text-3xl text-[#1B254B]">
                souvik kundu
              </span>
            </div>

            <p className="text-xs sm:text-[13px] text-[#525866] leading-relaxed max-w-sm">
              Hand-written with a fountain pen that lives in your browser. Developing scalable digital products &amp; full-stack systems.
            </p>

            <div className="pt-1 text-[11px] text-[#1B254B] tracking-wider uppercase font-semibold">
              Sister Nivedita University &bull; CSE 2028
            </div>
          </div>

          {/* Control Center Links (2 cols) */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-[11px] font-semibold tracking-widest uppercase text-[#6B7280] mb-4">
              NAVIGATION
            </h3>
            <ul className="space-y-2 text-xs text-[#374151]">
              {[
                { name: 'About', href: '#about' },
                { name: 'Journey', href: '#resume' },
                { name: 'Process', href: '#services' },
                { name: 'Work', href: '#projects' },
                { name: 'Contact', href: '#contact' },
              ].map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="hover:text-[#1B254B] transition-colors">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Neural Network Tech Stack (2 cols) */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-[11px] font-semibold tracking-widest uppercase text-[#6B7280] mb-4">
              TECH STACK
            </h3>
            <ul className="space-y-2 text-xs text-[#374151]">
              {['TypeScript', 'React', 'Python', 'Java', 'Tailwind'].map((tech) => (
                <li key={tech} className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1B254B]" />
                  <span>{tech}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Broadcast Line & Action Button (3 cols) */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-[11px] font-semibold tracking-widest uppercase text-[#6B7280] mb-4">
              CONNECT
            </h3>

            <div className="flex items-center gap-3">
              <a
                href="https://github.com/Souvik7661"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile (opens in new tab)"
                className="p-2.5 rounded-lg bg-white hover:bg-[#1B254B] text-[#1B254B] hover:text-white transition-all border border-[#E5E2DA]"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/in/souvik-kundu-0277593b1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile (opens in new tab)"
                className="p-2.5 rounded-lg bg-white hover:bg-[#1B254B] text-[#1B254B] hover:text-white transition-all border border-[#E5E2DA]"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="tel:+919831906881"
                aria-label="Phone Number"
                className="p-2.5 rounded-lg bg-white hover:bg-[#1B254B] text-[#1B254B] hover:text-white transition-all border border-[#E5E2DA]"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center justify-between w-full px-4 py-3 rounded-full bg-[#11131A] hover:bg-[#1B254B] text-white text-xs font-semibold tracking-wider uppercase transition-all shadow-sm group cursor-pointer"
            >
              <span>GET IN TOUCH</span>
              <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

        </div>

        {/* Legal & Compliance Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#6B7280] pt-2 border-b border-[#E5E2DA] pb-8">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <button
              onClick={onOpenPrivacy}
              className="hover:text-[#1B254B] transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <ShieldCheck size={14} />
              <span>Privacy Policy</span>
            </button>
            <button
              onClick={onOpenTerms}
              className="hover:text-[#1B254B] transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Scale size={14} />
              <span>Terms &amp; Conditions</span>
            </button>
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1B254B] transition-colors flex items-center gap-1.5"
            >
              <FileText size={14} />
              <span>Sitemap</span>
            </a>
            <a
              href="/llms.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1B254B] transition-colors flex items-center gap-1.5"
            >
              <span>llms.txt</span>
            </a>
          </div>

          <div className="text-[#6B7280] text-[11px]">
            &copy; {new Date().getFullYear()} Souvik Kundu. All rights reserved.
          </div>
        </div>

        {/* Bottom Editorial Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#6B7280] pt-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span className="text-emerald-700 font-semibold">Available for work</span>
          </div>

          <div>
            Hand-written with a fountain pen that lives in your browser
          </div>

          <div>
            Kolkata Time: <span className="text-[#1B254B] font-semibold">{timeStr || '02:30:00'}</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
