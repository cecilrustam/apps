import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { APP_URL, SITE_CONTENT } from '../content';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#B7C5C1]/95 backdrop-blur-sm border-b-[3px] border-[#111111]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        <a
          href="#top"
          className="text-xl sm:text-2xl font-bold tracking-[-0.04em] text-[#111111] whitespace-nowrap shrink-0 min-h-[44px] inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] rounded"
        >
          {SITE_CONTENT.brandName}
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-6 lg:gap-8"
        >
          {SITE_CONTENT.nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm lg:text-base font-semibold text-[#111111] hover:underline decoration-[2.5px] underline-offset-4 whitespace-nowrap shrink-0 min-h-[44px] inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={APP_URL}
            className="hidden md:inline-flex items-center justify-center bg-[#FFDF80] text-[#111111] font-bold text-sm lg:text-base px-5 py-2 min-h-[44px] nb-btn whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
          >
            {SITE_CONTENT.nav.ctaLabel}
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              mobileMenuOpen
                ? SITE_CONTENT.nav.mobileMenuCloseLabel
                : SITE_CONTENT.nav.mobileMenuOpenLabel
            }
            className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] bg-white text-[#111111] border-[3px] border-[#111111] rounded-xl shadow-[3px_3px_0_#111111] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Navigasi seluler"
          className="md:hidden bg-[#B7C5C1] border-t-[3px] border-[#111111] px-4 py-4 flex flex-col gap-2"
        >
          {SITE_CONTENT.nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="w-full min-h-[44px] px-4 py-2.5 bg-white text-[#111111] font-bold text-base border-[2.5px] border-[#111111] rounded-xl shadow-[3px_3px_0_#111111] flex items-center justify-between"
            >
              <span>{link.label}</span>
            </a>
          ))}
          <a
            href={APP_URL}
            onClick={handleLinkClick}
            className="mt-1 w-full min-h-[44px] px-5 py-3 bg-[#FFDF80] text-[#111111] font-bold text-base nb-btn flex items-center justify-center"
          >
            {SITE_CONTENT.nav.ctaLabel}
          </a>
        </nav>
      )}
    </header>
  );
}
