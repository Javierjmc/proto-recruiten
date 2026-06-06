import type { ReactNode } from 'react';
import { NavLink } from 'react-router';
import { cn } from '@/lib/utils';

interface SidebarLinkProps {
  to: string;
  icon: ReactNode;
  children: ReactNode;
}

export default function SidebarLink({ to, icon, children }: SidebarLinkProps) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
          isActive
            ? 'bg-[var(--color-sidebar-active)] text-white shadow-sm'
            : 'text-[var(--color-sidebar-text)] hover:bg-[var(--color-sidebar-hover)] hover:text-white'
        )
      }
    >
      <span className="text-lg leading-none">{icon}</span>
      <span>{children}</span>
    </NavLink>
  );
}
