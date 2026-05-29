'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  Briefcase, Users, Calendar, TrendingUp, UserCheck, Activity,
  ArrowRight, Plus, Clock, MapPin, ChevronRight, Star
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { RECRUITER_ANALYTICS, JOBS, APPLICATIONS, INTERVIEWS } from '@/lib/data/mock-data';
import { timeAgo, formatDate } from '@/lib/utils';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  AreaChart, Area, CartesianGrid
} from 'recharts';

const STAT_CARDS = [
  { label: 'Total Jobs', value: RECRUITER_ANALYTICS.totalJobs, icon: Briefcase, color: '#6366F1', change: '+2 this month' },
  { label: 'Active Jobs', value: RECRUITER_ANALYTICS.activeJobs, icon: Activity, color: '#8B5CF6', change: 'Receiving apps' },
  { label: 'Total Applicants', value: RECRUITER_ANALYTICS.totalApplicants, icon: Users, color: '#3B82F6', change: '+47 this week' },
  { label: 'Interviews', value: RECRUITER_ANALYTICS.interviewsScheduled, icon: Calendar, color: '#10B981', change: '3 upcoming' },
  { label: 'Hired', value: RECRUITER_ANALYTICS.hiredCandidates, icon: UserCheck, color: '#F59E0B', change: `${RECRUITER_ANALYTICS.offerAcceptanceRate}% acceptance` },
  { label: 'Avg Time to Hire', value: `${RECRUITER_ANALYTICS.averageTimeToHire}d`, icon: TrendingUp, color: '#A855F7', change: 'Industry: 35d' },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-3 shadow-glass text-xs">
        <p className="text-text-muted mb-1">{label}</p>
        <p className="font-semibold text-brand-indigo">{payload[0].value} {payload[0].name}</p>
      </div>
    );
  }
  return null;
};

export default function RecruiterDashboard() {
  const recentApps = APPLICATIONS.slice(0, 5);
  const upcomingInterviews = INTERVIEWS.slice(0, 3);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold mb-1">Recruiter Dashboard</h1>
          <p className="text-text-secondary">Welcome back! Here&apos;s your hiring overview.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <ThemeToggle />
          </div>
          <Link href="/recruiter/jobs/create">
            <Button><Plus className="w-4 h-4" />Post a Job</Button>
          </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {STAT_CARDS.map(stat => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="glass-card p-5">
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
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Applications Over Time */}
        <div className="glass-card p-5">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-base font-semibold">Applications Over Time</h3>
            <Badge variant="ghost" size="sm">Last 5 weeks</Badge>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={RECRUITER_ANALYTICS.applicationsOverTime}>
              <defs>
                <linearGradient id="grad1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E1E35" />
              <XAxis dataKey="date" stroke="#60608A" tick={{ fontSize: 10 }} tickFormatter={v => v.slice(5)} />
              <YAxis stroke="#60608A" tick={{ fontSize: 10 }} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="count" name="applications" stroke="#6366F1" fill="url(#grad1)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Pipeline Funnel */}
        <div className="glass-card p-5">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-base font-semibold">Hiring Pipeline</h3>
            <Link href="/recruiter/applications">
              <Button variant="ghost" size="sm" className="text-xs">View Pipeline <ArrowRight className="w-3.5 h-3.5" /></Button>
            </Link>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={RECRUITER_ANALYTICS.applicationsByStage} layout="vertical">
              <XAxis type="number" stroke="#60608A" tick={{ fontSize: 10 }} />
              <YAxis type="category" dataKey="stage" stroke="#60608A" tick={{ fontSize: 10 }} width={70} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" name="candidates" fill="url(#barGrad)" radius={[0, 6, 6, 0]} />
              <defs>
                <linearGradient id="barGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#6366F1" />
                  <stop offset="100%" stopColor="#8B5CF6" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Applications */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-display font-bold">Recent Applicants</h2>
            <Link href="/recruiter/applications">
              <Button variant="ghost" size="sm" className="text-xs">View all <ArrowRight className="w-3.5 h-3.5" /></Button>
            </Link>
          </div>
          <div className="space-y-3">
            {recentApps.map(app => (
              <div key={app.id} className="glass-card p-4 flex items-center gap-3">
                <Image src={app.candidate.avatar} alt={app.candidate.firstName} width={36} height={36} className="rounded-xl flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-text-primary truncate">
                    {app.candidate.firstName} {app.candidate.lastName}
                  </p>
                  <p className="text-xs text-text-muted">{app.job.title} · {timeAgo(app.appliedAt)}</p>
                </div>
                <Badge variant={app.status === 'rejected' ? 'error' : app.status === 'selected' ? 'success' : app.status === 'interview-scheduled' ? 'violet' : 'ghost'} size="sm">
                  {app.status.replace('-', ' ')}
                </Badge>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Interviews */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-display font-bold">Upcoming Interviews</h2>
            <Link href="/recruiter/interviews">
              <Button variant="ghost" size="sm" className="text-xs">View all <ArrowRight className="w-3.5 h-3.5" /></Button>
            </Link>
          </div>
          <div className="space-y-3">
            {upcomingInterviews.map(interview => (
              <div key={interview.id} className="glass-card p-4">
                <div className="flex items-center gap-3 mb-2">
                  <Image src={interview.candidate.avatar} alt={interview.candidate.firstName} width={36} height={36} className="rounded-xl flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text-primary">
                      {interview.candidate.firstName} {interview.candidate.lastName}
                    </p>
                    <p className="text-xs text-text-muted">{interview.job.title}</p>
                  </div>
                  <Badge variant="violet" size="sm">{interview.type}</Badge>
                </div>
                <div className="flex items-center gap-3 text-xs text-text-muted">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{formatDate(interview.scheduledAt)}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{interview.duration} min</span>
                </div>
              </div>
            ))}

            {upcomingInterviews.length === 0 && (
              <div className="glass-card p-10 text-center">
                <Calendar className="w-10 h-10 text-text-muted mx-auto mb-3 opacity-50" />
                <p className="text-sm text-text-muted">No upcoming interviews</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
