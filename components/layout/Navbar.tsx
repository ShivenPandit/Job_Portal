'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  Zap, Menu, X, ChevronDown, Bell, User, Briefcase,
  Building2, LayoutDashboard, LogOut, Settings
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

const NAV_LINKS = [
  { href: '/jobs', label: 'Browse Jobs' },
  { href: '/companies', label: 'Companies' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const pathname = usePathname();

  // Simulate logged-in state from localStorage (client-side)
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<'candidate' | 'recruiter' | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Read from localStorage for demo
    if (typeof window !== 'undefined') {
      const role = localStorage.getItem('aether_role') as 'candidate' | 'recruiter' | null;
      setIsLoggedIn(!!role);
      setUserRole(role);
    }
  }, []);

  const handleLogin = (role: 'candidate' | 'recruiter') => {
    localStorage.setItem('aether_role', role);
    setIsLoggedIn(true);
    setUserRole(role);
  };

  const handleLogout = () => {
    localStorage.removeItem('aether_role');
    setIsLoggedIn(false);
    setUserRole(null);
    setUserMenuOpen(false);
  };

  return (
    <>
      <nav className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-bg-base/80 backdrop-blur-xl border-b border-border-subtle'
          : 'bg-transparent'
      )}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-brand flex items-center justify-center shadow-glow-sm group-hover:shadow-glow transition-shadow">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-bold text-lg text-text-primary">
                Aether <span className="gradient-text-brand">Jobs</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'nav-link',
                    pathname === link.href && 'text-text-primary bg-bg-elevated'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Desktop Auth */}
            <div className="hidden md:flex items-center gap-3">
              <ThemeToggle />
              {isLoggedIn ? (
                <>
                  <Link href={userRole === 'recruiter' ? '/recruiter/dashboard' : '/candidate/dashboard'}>
                    <Button variant="ghost" size="sm" className="gap-2">
                      <LayoutDashboard className="w-4 h-4" />
                      Dashboard
                    </Button>
                  </Link>
                  <div className="relative">
                    <button
                      onClick={() => setUserMenuOpen(!userMenuOpen)}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-bg-elevated border border-border-default hover:border-border-strong transition-all"
                    >
                      <div className="w-6 h-6 rounded-full bg-gradient-brand flex items-center justify-center text-xs text-white font-bold">
                        A
                      </div>
                      <span className="text-sm text-text-primary font-medium">Alex Morgan</span>
                      <ChevronDown className={cn('w-4 h-4 text-text-muted transition-transform', userMenuOpen && 'rotate-180')} />
                    </button>
                    {userMenuOpen && (
                      <div className="absolute right-0 top-full mt-2 w-52 glass-card p-1.5 shadow-glass z-50">
                        <div className="px-3 py-2 mb-1">
                          <p className="text-xs text-text-muted capitalize">{userRole} account</p>
                        </div>
                        <div className="divider mb-1" />
                        <Link href={userRole === 'candidate' ? '/candidate/profile' : '/recruiter/settings'} onClick={() => setUserMenuOpen(false)}>
                          <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-text-secondary hover:text-text-primary hover:bg-bg-elevated rounded-lg transition-all">
                            <User className="w-4 h-4" />
                            Profile
                          </button>
                        </Link>
                        <Link href={userRole === 'candidate' ? '/candidate/settings' : '/recruiter/settings'} onClick={() => setUserMenuOpen(false)}>
                          <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-text-secondary hover:text-text-primary hover:bg-bg-elevated rounded-lg transition-all">
                            <Settings className="w-4 h-4" />
                            Settings
                          </button>
                        </Link>
                        <div className="divider my-1" />
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-3 px-3 py-2 text-sm text-error hover:bg-error/10 rounded-lg transition-all"
                        >
                          <LogOut className="w-4 h-4" />
                          Sign out
                        </button>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <Link href="/login">
                    <Button variant="ghost" size="sm">Sign in</Button>
                  </Link>
                  <Link href="/register">
                    <Button size="sm">Get Started</Button>
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg bg-bg-elevated border border-border-default"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden bg-bg-surface/95 backdrop-blur-xl border-t border-border-subtle p-4 space-y-2">
            {NAV_LINKS.map(link => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-text-secondary hover:text-text-primary hover:bg-bg-elevated transition-all',
                  pathname === link.href && 'text-text-primary bg-bg-elevated'
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 flex flex-col gap-2">
              <div className="flex justify-end mb-2">
                <ThemeToggle />
              </div>
              {isLoggedIn ? (
                <Link href={userRole === 'recruiter' ? '/recruiter/dashboard' : '/candidate/dashboard'} onClick={() => setMobileOpen(false)}>
                  <Button className="w-full" variant="secondary">Dashboard</Button>
                </Link>
              ) : (
                <>
                  <Link href="/login" onClick={() => setMobileOpen(false)}>
                    <Button className="w-full" variant="secondary">Sign in</Button>
                  </Link>
                  <Link href="/register" onClick={() => setMobileOpen(false)}>
                    <Button className="w-full">Get Started</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>
      {/* Spacer for fixed nav */}
      <div className="h-16" />
    </>
  );
}
