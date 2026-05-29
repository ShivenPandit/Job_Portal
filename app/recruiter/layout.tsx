'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Briefcase, ClipboardList, Users, Calendar,
  BarChart3, Settings, LogOut, Zap, Menu, X, Building2
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { COMPANIES } from '@/lib/data/mock-data';
import Image from 'next/image';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

const NAV_ITEMS = [
  { href: '/recruiter/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/recruiter/jobs', icon: Briefcase, label: 'Jobs' },
  { href: '/recruiter/applications', icon: ClipboardList, label: 'Applications' },
  { href: '/recruiter/candidates', icon: Users, label: 'Candidates' },
  { href: '/recruiter/interviews', icon: Calendar, label: 'Interviews' },
  { href: '/recruiter/reports', icon: BarChart3, label: 'Reports' },
  { href: '/recruiter/settings', icon: Settings, label: 'Settings' },
];

const company = COMPANIES[2]; // Stripe as recruiter company

export default function RecruiterLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="px-4 py-5 border-b border-border-subtle">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-brand flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="font-display font-bold text-base text-text-primary">
            Aether <span className="gradient-text-brand">Jobs</span>
          </span>
        </Link>
      </div>

      {/* Company Info */}
      <div className="p-4 border-b border-border-subtle">
        <div className="flex items-center gap-3 mb-2">
          <Image src={company.logo} alt={company.name} width={36} height={36} className="rounded-xl flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-text-primary truncate">{company.name}</p>
            <p className="text-xs text-text-muted">Recruiter Account</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg bg-brand-indigo/10 border border-brand-indigo/20">
          <Building2 className="w-3.5 h-3.5 text-brand-indigo" />
          <span className="text-xs font-medium text-brand-indigo">{company.openPositions} Active Jobs</span>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
        {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link key={href} href={href} onClick={() => setSidebarOpen(false)}>
              <div className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 cursor-pointer',
                active ? 'text-white bg-gradient-brand shadow-glow-sm' : 'text-text-secondary hover:text-text-primary hover:bg-bg-elevated'
              )}>
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span>{label}</span>
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-border-subtle flex gap-2">
        <Link href="/" onClick={() => { if (typeof window !== 'undefined') localStorage.removeItem('aether_role'); }} className="flex-1">
          <button className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium text-error hover:bg-error/10 transition-all">
            <LogOut className="w-4 h-4" />Sign Out
          </button>
        </Link>
        <div className="flex-shrink-0 flex items-center">
          <ThemeToggle />
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex">
      <aside className="hidden lg:flex flex-col w-64 flex-shrink-0 bg-bg-surface border-r border-border-subtle fixed top-0 left-0 bottom-0 z-30">
        <SidebarContent />
      </aside>

      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <div className="relative z-50 w-72 bg-bg-surface border-r border-border-subtle">
            <button className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-bg-elevated flex items-center justify-center" onClick={() => setSidebarOpen(false)}>
              <X className="w-4 h-4" />
            </button>
            <SidebarContent />
          </div>
        </div>
      )}

      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        <div className="lg:hidden flex items-center justify-between px-4 py-3 bg-bg-surface border-b border-border-subtle sticky top-0 z-20">
          <button onClick={() => setSidebarOpen(true)} className="w-9 h-9 rounded-xl bg-bg-elevated flex items-center justify-center">
            <Menu className="w-4 h-4" />
          </button>
          <span className="font-display font-bold text-sm gradient-text-brand">Aether Jobs</span>
          <ThemeToggle />
        </div>
        <main className="flex-1 p-4 sm:p-6 lg:p-8 bg-mesh">{children}</main>
      </div>
    </div>
  );
}
