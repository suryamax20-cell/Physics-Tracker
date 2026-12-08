import React from 'react';
import { Award, BookOpen, LayoutDashboard, RotateCcw } from 'lucide-react';

interface MobileNavProps {
  activeSection: string;
}

const MOBILE_ITEMS = [
  { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
  { id: 'study', label: 'Chapters', icon: BookOpen },
  { id: 'revision', label: 'Revision', icon: RotateCcw },
  { id: 'final', label: 'Final', icon: Award },
];

export const MobileNav: React.FC<MobileNavProps> = ({ activeSection }) => {
  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed right-0 bottom-0 left-0 z-30 border-t border-white/[0.1] bg-[#0d0f18]/95 backdrop-blur-md md:hidden"
    >
      <div className="grid h-14 grid-cols-4 items-center px-2">
        {MOBILE_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-lg text-[11px] font-medium transition-colors ${
                isActive ? 'text-[#c4b5fd]' : 'text-[#8e94ad]'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{item.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
};
