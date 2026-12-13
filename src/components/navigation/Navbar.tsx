import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useSimulation } from '../../simulation/engine/simulationContext';

const NAV_LINKS = [
  { to: '/experience', label: 'Experience' },
  { to: '/laboratory', label: 'Laboratory' },
  { to: '/architecture', label: 'Architecture' },
  { to: '/validation', label: 'Validation' },
  { to: '/about', label: 'About' },
];

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const { state } = useSimulation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isLanding = pathname === '/';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled || !isLanding
          ? 'border-b border-[#E2E5DF] bg-[#F5F5F2]/95 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Wordmark */}
        <Link
          to="/"
          className="flex items-center gap-2.5 font-display text-sm font-bold tracking-[0.22em] text-[#202521] transition-opacity hover:opacity-80"
        >
          <span
            className={`h-2 w-2 rounded-full transition-colors ${
              state.bleConnected && state.devicePowered
                ? 'bg-[#D9A44F] shadow-[0_0_8px_rgba(217,164,79,0.7)]'
                : 'bg-[#9A9F99]'
            }`}
          />
          LINKSTATE
        </Link>

        {/* Center: Links */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`relative py-1 text-sm font-medium transition-colors ${
                  active
                    ? 'text-[#202521]'
                    : 'text-[#737A75] hover:text-[#202521]'
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#D9A44F]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Status + CTA */}
        <div className="hidden items-center gap-4 md:flex">
          <div className="flex items-center gap-2 rounded-full border border-[#E2E5DF] bg-[#FFFFFF]/80 px-3 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#6E987B]" />
            <span className="font-mono text-[10px] font-medium tracking-wider text-[#737A75]">
              PROTOTYPE LIVE
            </span>
          </div>
          <Link
            to="/experience"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#222925] px-4 py-2 text-xs font-medium text-[#F5F5F2] transition-all hover:bg-[#323C36] active:scale-[0.98]"
          >
            Explore Prototype
            <ArrowUpRight className="h-3.5 w-3.5 text-[#D9A44F]" />
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          className="inline-flex items-center justify-center rounded-md border border-[#E2E5DF] bg-[#FFFFFF] p-2 text-[#202521] md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E2E5DF] bg-[#F5F5F2] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`rounded-md px-3 py-2.5 text-sm font-medium ${
                    active
                      ? 'bg-[#ECEDE8] text-[#202521]'
                      : 'text-[#737A75] hover:bg-[#ECEDE8]/60 hover:text-[#202521]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              to="/experience"
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-md bg-[#222925] px-4 py-2.5 text-sm font-medium text-[#F5F5F2]"
            >
              Explore Prototype
              <ArrowUpRight className="h-4 w-4 text-[#D9A44F]" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};
