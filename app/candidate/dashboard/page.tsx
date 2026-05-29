'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  ClipboardList, BookmarkCheck, TrendingUp, Bell, Star,
  ArrowRight, Briefcase, MapPin, Clock, Users, Zap,
  CheckCircle2, Circle, AlertCircle
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { DEMO_CANDIDATE, APPLICATIONS, JOBS, NOTIFICATIONS } from '@/lib/data/mock-data';
import { formatSalary, timeAgo } from '@/lib/utils';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

const STATUS_CONFIG: Record<string, { label: string; color: string; badgeVariant: any }> = {
  'applied': { label: 'Applied', color: 'text-text-muted', badgeVariant: 'ghost' },
  'under-review': { label: 'Under Review', color: 'text-warning', badgeVariant: 'warning' },
  'shortlisted': { label: 'Shortlisted', color: 'text-brand-indigo', badgeVariant: 'primary' },
  'interview-scheduled': { label: 'Interview', color: 'text-brand-violet', badgeVariant: 'violet' },
  'selected': { label: 'Selected', color: 'text-success', badgeVariant: 'success' },
  'rejected': { label: 'Rejected', color: 'text-error', badgeVariant: 'error' },
};

export default function CandidateDashboard() {
  const recentJobs = JOBS.slice(0, 4);
  const unread = NOTIFICATIONS.filter(n => !n.read);

  const stats = [
    {
      label: 'Total Applications',
      value: APPLICATIONS.length,
      change: '+2 this week',
      icon: ClipboardList,
      color: '#6366F1',
      href: '/candidate/applications'
    },
    {
      label: 'Active Applications',
      value: APPLICATIONS.filter(a => a.status !== 'rejected').length,
      change: '1 interview scheduled',
      icon: TrendingUp,
      color: '#8B5CF6',
      href: '/candidate/applications'
    },
    {
      label: 'Saved Jobs',
      value: 12,
      change: '3 expiring soon',
      icon: BookmarkCheck,
      color: '#3B82F6',
      href: '/candidate/saved'
    },
    {
      label: 'Unread Notifications',
      value: unread.length,
      change: 'View all',
      icon: Bell,
      color: '#10B981',
      href: '/candidate/notifications'
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold mb-1">
            Good morning, {DEMO_CANDIDATE.firstName}! 👋
          </h1>
          <p className="text-text-secondary">Here&apos;s what&apos;s happening with your job search.</p>
        </div>
        <div className="flex items-center gap-3">
          {DEMO_CANDIDATE.isOpenToWork && (
            <Badge variant="success" dot className="hidden sm:inline-flex flex-shrink-0 mt-1">Open to Work</Badge>
          )}
          <div className="hidden lg:block mt-1">
            <ThemeToggle />
          </div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map(stat => {
          const Icon = stat.icon;
          return (
            <Link key={stat.label} href={stat.href}>
              <div className="glass-card-hover p-5 group h-full">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-text-muted">{stat.label}</span>
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                    style={{ background: `${stat.color}20`, border: `1px solid ${stat.color}30` }}>
                    <Icon className="w-4 h-4" style={{ color: stat.color }} />
                  </div>
                </div>
                <div className="text-3xl font-display font-bold text-text-primary mb-1">{stat.value}</div>
                <div className="text-xs text-text-muted">{stat.change}</div>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Applications */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-display font-bold">Recent Applications</h2>
            <Link href="/candidate/applications">
              <Button variant="ghost" size="sm" className="text-xs">View all <ArrowRight className="w-3.5 h-3.5" /></Button>
            </Link>
          </div>
          <div className="space-y-3">
            {APPLICATIONS.map(app => {
              const config = STATUS_CONFIG[app.status] || STATUS_CONFIG['applied'];
              return (
                <div key={app.id} className="glass-card p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-bg-elevated border border-border-default overflow-hidden flex-shrink-0">
                    <Image src={app.job.company.logo} alt={app.job.company.name} width={40} height={40} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text-primary truncate">{app.job.title}</p>
                    <p className="text-xs text-text-muted">{app.job.company.name} · {timeAgo(app.appliedAt)}</p>
                  </div>
                  <Badge variant={config.badgeVariant} size="sm" dot className="flex-shrink-0">
                    {config.label}
                  </Badge>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-5">
          {/* Profile Completion */}
          <div className="glass-card p-5">
            <h3 className="text-sm font-semibold mb-3">Profile Completion</h3>
            <div className="flex items-center gap-3 mb-3">
              <div className="relative w-16 h-16 flex-shrink-0">
                <svg className="w-16 h-16 -rotate-90" viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="15.9" fill="none" stroke="#1A1A2E" strokeWidth="3" />
                  <circle cx="18" cy="18" r="15.9" fill="none" stroke="url(#grad)" strokeWidth="3"
                    strokeDasharray={`${DEMO_CANDIDATE.profileCompletion} ${100 - DEMO_CANDIDATE.profileCompletion}`}
                    strokeLinecap="round" />
                  <defs>
                    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#6366F1" />
                      <stop offset="100%" stopColor="#8B5CF6" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xs font-bold text-text-primary">{DEMO_CANDIDATE.profileCompletion}%</span>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-text-primary">Almost there!</p>
                <p className="text-xs text-text-muted">Complete your profile to get more visibility</p>
              </div>
            </div>
            <div className="space-y-2">
              {[
                { label: 'Add a profile photo', done: true },
                { label: 'Add work experience', done: true },
                { label: 'Upload resume', done: true },
                { label: 'Add certifications', done: false },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-2 text-xs">
                  {item.done
                    ? <CheckCircle2 className="w-3.5 h-3.5 text-success flex-shrink-0" />
                    : <Circle className="w-3.5 h-3.5 text-text-muted flex-shrink-0" />}
                  <span className={item.done ? 'text-text-muted line-through' : 'text-text-secondary'}>{item.label}</span>
                </div>
              ))}
            </div>
            <Link href="/candidate/profile" className="mt-3 block">
              <Button variant="outline" size="sm" className="w-full text-xs">Complete Profile</Button>
            </Link>
          </div>

          {/* Recent Notifications */}
          <div className="glass-card p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold">Recent Activity</h3>
              <Link href="/candidate/notifications">
                <span className="text-xs text-brand-indigo hover:text-brand-violet transition-colors">View all</span>
              </Link>
            </div>
            <div className="space-y-3">
              {NOTIFICATIONS.slice(0, 3).map(notif => (
                <div key={notif.id} className={`flex items-start gap-2.5 ${!notif.read ? 'opacity-100' : 'opacity-60'}`}>
                  <div className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${!notif.read ? 'bg-brand-indigo' : 'bg-border-strong'}`} />
                  <div>
                    <p className="text-xs font-medium text-text-primary">{notif.title}</p>
                    <p className="text-xs text-text-muted">{timeAgo(notif.createdAt)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Latest Jobs */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-display font-bold">Recommended Jobs</h2>
          <Link href="/candidate/jobs">
            <Button variant="ghost" size="sm" className="text-xs">Browse all <ArrowRight className="w-3.5 h-3.5" /></Button>
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {recentJobs.map(job => (
            <Link key={job.id} href={`/jobs/${job.id}`}>
              <div className="glass-card-hover p-4 group">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-bg-elevated border border-border-default overflow-hidden flex-shrink-0">
                    <Image src={job.company.logo} alt={job.company.name} width={40} height={40} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-text-primary group-hover:text-brand-indigo transition-colors truncate">{job.title}</h4>
                    <p className="text-xs text-text-muted">{job.company.name}</p>
                  </div>
                  {job.remote && <Badge variant="success" size="sm">Remote</Badge>}
                </div>
                <div className="flex items-center justify-between text-xs text-text-muted">
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{job.location}</span>
                  <span className="text-success font-medium">${formatSalary(job.salaryMin, job.salaryMax)}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
