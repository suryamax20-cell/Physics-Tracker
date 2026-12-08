import React from 'react';
import { Sparkles } from 'lucide-react';

interface TopBarProps {
  activeSection: string;
  onRequestReset: () => void;
}

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Overview' },
  { id: 'study', label: 'Chapter Tracker' },
  { id: 'revision', label: 'Revision Queue' },
  { id: 'final', label: 'Final Revision' },
];

export const TopBar: React.FC<TopBarProps> = ({ activeSection, onRequestReset }) => {
  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#090a10]/88 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 md:h-16">
        <a
          href="#dashboard"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-base font-bold tracking-tight text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9a7bff]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#9a7bff]/35 bg-[#9a7bff]/15 text-[#c7b5ff]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span>Physics Quest</span>
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`shrink-0 whitespace-nowrap border-b-2 py-1 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9a7bff] ${
                  isActive
                    ? 'border-[#9a7bff] text-white'
                    : 'border-transparent text-[#989db5] hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center">
          <button
            type="button"
            onClick={onRequestReset}
            className="min-h-[38px] shrink-0 cursor-pointer whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-[#d4d7e6] transition-colors duration-150 hover:border-[#e7bd70]/50 hover:bg-[#e7bd70]/10 hover:text-[#f5d593] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a7bff]"
          >
            Reset Progress
          </button>
        </div>
      </div>
    </header>
  );
};
