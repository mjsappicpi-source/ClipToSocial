import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string, hash?: string) => void;
}

const NAV_LINKS = [
  { label: 'What We Create', hash: '#what-we-create' },
  { label: 'How It Works', hash: '#how-it-works' },
  { label: 'Packages', hash: '#packages' },
  { label: 'Samples', hash: '#samples' },
  { label: 'FAQ', hash: '#faq' },
  { label: 'Contact', hash: '#contact' },
];

export default function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (hash: string) => {
    setMobileOpen(false);
    onNavigate('/', hash);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0B1220]/95 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-8">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            if (currentPath !== '/') {
              onNavigate('/');
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded"
        >
          ClipToSocial
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.hash}
              href={`/${link.hash}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.hash);
              }}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#A3152E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/#packages"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#packages');
            }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#A3152E] hover:bg-[#871125] transition-colors rounded-md whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Get Started
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="lg:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-slate-200 hover:text-white border border-white/15 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden bg-[#0B1220] border-t border-white/10 px-4 sm:px-6 py-5"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.hash}
                href={`/${link.hash}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.hash);
                }}
                className="px-3 py-3 text-base font-medium text-slate-200 hover:text-white hover:bg-white/5 rounded-md transition-colors min-h-[44px] flex items-center"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-white/10">
              <a
                href="/#packages"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('#packages');
                }}
                className="w-full inline-flex items-center justify-center px-5 py-3 text-base font-medium text-white bg-[#A3152E] hover:bg-[#871125] rounded-md transition-colors min-h-[44px]"
              >
                Get Started
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
