import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenInquiry: (variant: 'wedding' | 'corporate') => void;
}

/**
 * Official Kempinski-aligned luxury header:
 * - Luminous gallery white (#FFFFFF) with stellarBlue (#02102A) typography & darkStone (#B5A191) rules
 * - Zero backdrop-blur (locked 60fps scroll performance)
 * - Signature rectangular darkStone-bordered CTA button and left-to-right animated nav underlines
 */
export function Navbar({ onOpenInquiry }: NavbarProps) {
  const { pathname } = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const el = progressRef.current;
      if (!el) return;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      el.style.transform = `scaleX(${ratio})`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  const isWeddings = pathname === '/weddings';
  const isCorporate = pathname === '/corporate';

  const navItems = [
    { to: '/', label: 'Overview' },
    { to: '/weddings', label: 'Weddings' },
    { to: '/corporate', label: 'Corporate Events' },
  ];

  const handleCtaClick = () => {
    setMobileMenuOpen(false);
    if (isWeddings) {
      onOpenInquiry('wedding');
    } else if (isCorporate) {
      onOpenInquiry('corporate');
    } else {
      document.getElementById('every-stage')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const ctaLabel = isWeddings
    ? 'Book Viewing'
    : isCorporate
      ? 'Request Proposal'
      : 'Our Promise';

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#999FAA]/30 bg-white text-[#02102A]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8 lg:px-10">
        {/* Left: Editorial Wordmark */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex flex-col leading-none"
        >
          <span className="font-serif text-xl font-medium tracking-[0.04em] text-[#02102A] sm:text-2xl">
            The Capitol Kempinski
          </span>
          <span className="mt-1 text-[10px] font-medium tracking-[0.26em] text-[#8E7765] uppercase">
            Purposefully Served · Singapore
          </span>
        </Link>

        {/* Center: Clean Kempinski Underline Navigation (Zero SaaS pill clutter) */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                data-active={active ? 'true' : 'false'}
                className={`kempinski-link py-1 text-xs font-medium tracking-[0.16em] uppercase transition-colors duration-150 ${
                  active ? 'text-[#8E7765]' : 'text-[#02102A] hover:text-[#8E7765]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Signature Kempinski Rectangular Bordered Action Button */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleCtaClick}
            className={`hidden px-5 py-2.5 text-[11px] font-medium tracking-[0.16em] uppercase transition-colors duration-150 sm:inline-flex ${
              isCorporate
                ? 'border border-[#1E4D3B] bg-[#1E4D3B] text-white hover:bg-[#163B2D]'
                : 'border border-[#B5A191] bg-transparent text-[#02102A] hover:bg-[#B5A191] hover:text-white'
            }`}
          >
            {ctaLabel}
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center border border-[#999FAA]/40 p-2 text-[#02102A] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-[#999FAA]/25 bg-white px-5 py-5 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {navItems.map((item) => {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`border-b border-[#999FAA]/20 py-2 text-xs font-medium tracking-[0.16em] uppercase ${
                    active ? 'text-[#8E7765]' : 'text-[#02102A]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={handleCtaClick}
              className="kempinski-btn-outline mt-2 w-full"
            >
              {ctaLabel}
            </button>
          </nav>
        </div>
      )}

      {/* Subtle 2px DarkStone GPU Scroll Line */}
      <div className="h-[2px] w-full bg-[#999FAA]/15">
        <div
          ref={progressRef}
          aria-hidden="true"
          style={{ transform: 'scaleX(0)', transformOrigin: '0% 50%' }}
          className="h-full w-full bg-[#B5A191]"
        />
      </div>
    </header>
  );
}
