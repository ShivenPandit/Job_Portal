'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, User, FileText, Briefcase, ClipboardList,
  BookmarkCheck, Bell, Settings, LogOut, Zap, Menu, X,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { DEMO_CANDIDATE, NOTIFICATIONS } from '@/lib/data/mock-data';
import Image from 'next/image';

const NAV_ITEMS = [
  { href: '/candidate/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/candidate/profile', icon: User, label: 'My Profile' },
  { href: '/candidate/resume', icon: FileText, label: 'Resume' },
  { href: '/candidate/jobs', icon: Briefcase, label: 'Jobs' },
  { href: '/candidate/applications', icon: ClipboardList, label: 'Applications' },
  { href: '/candidate/saved', icon: BookmarkCheck, label: 'Saved Jobs' },
  { href: '/candidate/notifications', icon: Bell, label: 'Notifications' },
  { href: '/candidate/settings', icon: Settings, label: 'Settings' },
];

const unreadCount = NOTIFICATIONS.filter(n => !n.read).length;

export default function CandidateLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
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

      {/* Profile Summary */}
      <div className="p-4 border-b border-border-subtle">
        <div className="flex items-center gap-3">
          <Image
            src={DEMO_CANDIDATE.avatar}
            alt={`${DEMO_CANDIDATE.firstName} ${DEMO_CANDIDATE.lastName}`}
            width={40}
            height={40}
            className="rounded-xl flex-shrink-0"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-text-primary truncate">
              {DEMO_CANDIDATE.firstName} {DEMO_CANDIDATE.lastName}
            </p>
            <p className="text-xs text-text-muted">Candidate</p>
          </div>
          {DEMO_CANDIDATE.isOpenToWork && (
            <div className="w-2 h-2 rounded-full bg-success animate-pulse-slow" title="Open to work" />
          )}
        </div>
        {/* Profile completion */}
        <div className="mt-3">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-text-muted">Profile Completion</span>
            <span className="text-brand-indigo font-medium">{DEMO_CANDIDATE.profileCompletion}%</span>
          </div>
          <div className="h-1.5 bg-bg-elevated rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-brand rounded-full transition-all"
              style={{ width: `${DEMO_CANDIDATE.profileCompletion}%` }}
            />
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
        {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link key={href} href={href} onClick={() => setSidebarOpen(false)}>
              <div className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 cursor-pointer',
                active
                  ? 'text-white bg-gradient-brand shadow-glow-sm'
                  : 'text-text-secondary hover:text-text-primary hover:bg-bg-elevated'
              )}>
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span className="flex-1">{label}</span>
                {label === 'Notifications' && unreadCount > 0 && (
                  <span className="w-5 h-5 rounded-full bg-error text-white text-[10px] flex items-center justify-center font-bold">
                    {unreadCount}
                  </span>
                )}
                {active && <ChevronRight className="w-3.5 h-3.5 opacity-70" />}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Bottom actions */}
      <div className="p-3 border-t border-border-subtle">
        <Link href="/">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-error hover:bg-error/10 transition-all" onClick={() => localStorage.removeItem('aether_role')}>
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 flex-shrink-0 bg-bg-surface border-r border-border-subtle fixed top-0 left-0 bottom-0 z-30">
        <SidebarContent />
      </aside>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <div className="relative z-50 w-72 bg-bg-surface border-r border-border-subtle">
            <button
              className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-bg-elevated flex items-center justify-center"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="w-4 h-4" />
            </button>
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        {/* Mobile Header */}
        <div className="lg:hidden flex items-center justify-between px-4 py-3 bg-bg-surface border-b border-border-subtle sticky top-0 z-20">
          <button
            onClick={() => setSidebarOpen(true)}
            className="w-9 h-9 rounded-xl bg-bg-elevated flex items-center justify-center"
          >
            <Menu className="w-4 h-4" />
          </button>
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-brand flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-display font-bold text-sm">Aether Jobs</span>
          </Link>
          <div className="w-9" />
        </div>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
