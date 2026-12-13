import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#323A35] bg-[#222925] text-[#F5F5F2]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#D9A44F] animate-amber-glow" />
              <span className="font-display text-sm font-bold tracking-[0.22em] text-[#F5F5F2]">
                LINKSTATE
              </span>
            </div>
            <p className="mt-2 font-mono text-[11px] tracking-wider text-[#9A9F99]">
              CONNECTED HARDWARE. VERIFIED COMMUNICATION.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-[#9A9F99]" aria-label="Footer navigation">
            <Link to="/experience" className="transition-colors hover:text-[#F5F5F2]">
              Experience
            </Link>
            <Link to="/laboratory" className="transition-colors hover:text-[#F5F5F2]">
              Laboratory
            </Link>
            <Link to="/architecture" className="transition-colors hover:text-[#F5F5F2]">
              Architecture
            </Link>
            <Link to="/validation" className="transition-colors hover:text-[#F5F5F2]">
              Validation
            </Link>
            <Link to="/about" className="transition-colors hover:text-[#F5F5F2]">
              About
            </Link>
          </nav>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-[#323A35] pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[#9A9F99]">
            Interactive frontend demonstration. Hardware communication, backend events and iOS lifecycle behavior are simulated.
          </p>
          <p className="font-mono text-[11px] tracking-wider text-[#737A75]">
            LINKSTATE / PROTOTYPE ENVIRONMENT
          </p>
        </div>
      </div>
    </footer>
  );
};
