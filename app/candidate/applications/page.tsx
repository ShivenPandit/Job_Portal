'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  Clock, CheckCircle2, XCircle, AlertCircle, Calendar, 
  ArrowRight, Briefcase, MapPin, ChevronDown, ChevronUp
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { APPLICATIONS } from '@/lib/data/mock-data';
import { formatDate, timeAgo } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import type { Application, ApplicationStatus } from '@/lib/types';

const STATUS_CONFIG: Record<ApplicationStatus, { label: string; badgeVariant: any; icon: React.ElementType; color: string }> = {
  'applied': { label: 'Applied', badgeVariant: 'ghost', icon: Clock, color: 'text-text-muted' },
  'under-review': { label: 'Under Review', badgeVariant: 'warning', icon: AlertCircle, color: 'text-warning' },
  'shortlisted': { label: 'Shortlisted', badgeVariant: 'primary', icon: CheckCircle2, color: 'text-brand-indigo' },
  'interview-scheduled': { label: 'Interview Scheduled', badgeVariant: 'violet', icon: Calendar, color: 'text-brand-violet' },
  'selected': { label: 'Selected! 🎉', badgeVariant: 'success', icon: CheckCircle2, color: 'text-success' },
  'rejected': { label: 'Not Selected', badgeVariant: 'error', icon: XCircle, color: 'text-error' },
};

const PIPELINE_STAGES = ['applied', 'under-review', 'shortlisted', 'interview-scheduled', 'selected'];

function ApplicationCard({ app }: { app: Application }) {
  const [expanded, setExpanded] = useState(false);
  const config = STATUS_CONFIG[app.status];
  const Icon = config.icon;

  const currentStageIndex = PIPELINE_STAGES.indexOf(app.status);
  const isRejected = app.status === 'rejected';

  return (
    <div className="glass-card p-5">
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-xl bg-bg-elevated border border-border-default overflow-hidden flex-shrink-0">
          <Image src={app.job.company.logo} alt={app.job.company.name} width={48} height={48} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <Link href={`/jobs/${app.job.id}`}>
                <h3 className="font-semibold text-text-primary hover:text-brand-indigo transition-colors">
                  {app.job.title}
                </h3>
              </Link>
              <p className="text-sm text-text-muted">{app.job.company.name}</p>
            </div>
            <Badge variant={config.badgeVariant} size="sm" dot className="flex-shrink-0">
              {config.label}
            </Badge>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 text-xs text-text-muted mb-4">
        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{app.job.location}</span>
        <span className="flex items-center gap-1"><Briefcase className="w-3 h-3" />{app.job.type}</span>
        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />Applied {timeAgo(app.appliedAt)}</span>
        {app.interviewDate && (
          <span className="flex items-center gap-1 text-brand-violet">
            <Calendar className="w-3 h-3" />Interview: {formatDate(app.interviewDate)}
          </span>
        )}
      </div>

      {/* Pipeline Progress */}
      {!isRejected && (
        <div className="mb-4">
          <div className="flex items-center justify-between">
            {PIPELINE_STAGES.map((stage, i) => {
              const stageConfig = STATUS_CONFIG[stage as ApplicationStatus];
              const isCurrent = stage === app.status;
              const isPassed = i <= currentStageIndex;
              return (
                <div key={stage} className="flex items-center flex-1">
                  <div className={cn(
                    'w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-all',
                    isCurrent ? 'bg-gradient-brand shadow-glow-sm' :
                      isPassed ? 'bg-success/20 border border-success/40' :
                        'bg-bg-elevated border border-border-default'
                  )}>
                    {isPassed && !isCurrent
                      ? <CheckCircle2 className="w-3 h-3 text-success" />
                      : isCurrent
                        ? <div className="w-2 h-2 rounded-full bg-white" />
                        : <div className="w-2 h-2 rounded-full bg-border-strong" />}
                  </div>
                  {i < PIPELINE_STAGES.length - 1 && (
                    <div className={cn(
                      'h-px flex-1 mx-1 transition-all',
                      isPassed && i < currentStageIndex ? 'bg-success' : 'bg-border-subtle'
                    )} />
                  )}
                </div>
              );
            })}
          </div>
          <div className="flex justify-between mt-1.5">
            {PIPELINE_STAGES.map((stage, i) => (
              <span key={stage} className={cn(
                'text-[9px] text-center flex-1',
                i === currentStageIndex ? 'text-brand-indigo font-medium' : 'text-text-muted'
              )}>
                {STATUS_CONFIG[stage as ApplicationStatus].label.split(' ')[0]}
              </span>
            ))}
          </div>
        </div>
      )}

      {isRejected && (
        <div className="mb-4 p-3 rounded-xl bg-error/10 border border-error/20">
          <p className="text-xs text-error">{app.timeline[app.timeline.length - 1].note || 'Your application was not selected.'}</p>
        </div>
      )}

      {/* Timeline */}
      {expanded && (
        <div className="border-t border-border-subtle pt-4 mt-2">
          <h4 className="text-xs font-semibold text-text-muted mb-3">Application Timeline</h4>
          <div className="space-y-3">
            {[...app.timeline].reverse().map((event, i) => {
              const evConfig = STATUS_CONFIG[event.status];
              const EvIcon = evConfig?.icon || Clock;
              return (
                <div key={event.id} className="flex gap-3">
                  <div className={cn(
                    'w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5',
                    evConfig?.badgeVariant === 'error' ? 'bg-error/20' :
                      evConfig?.badgeVariant === 'success' ? 'bg-success/20' :
                        'bg-brand-indigo/20'
                  )}>
                    <EvIcon className={cn('w-3 h-3', evConfig?.color)} />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-text-primary">{evConfig?.label}</p>
                    <p className="text-xs text-text-muted">{formatDate(event.date)}</p>
                    {event.note && <p className="text-xs text-text-secondary mt-0.5 italic">"{event.note}"</p>}
                  </div>
                </div>
              );
            })}
          </div>
          {app.recruiterNotes && (
            <div className="mt-3 p-3 rounded-xl bg-bg-elevated border border-border-default">
              <p className="text-xs text-text-muted mb-1">Recruiter Notes</p>
              <p className="text-xs text-text-secondary">{app.recruiterNotes}</p>
            </div>
          )}
        </div>
      )}

      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full mt-3 pt-3 border-t border-border-subtle flex items-center justify-center gap-1.5 text-xs text-text-muted hover:text-text-primary transition-colors"
      >
        {expanded ? <><ChevronUp className="w-3.5 h-3.5" />Hide timeline</> : <><ChevronDown className="w-3.5 h-3.5" />View timeline</>}
      </button>
    </div>
  );
}

export default function ApplicationsPage() {
  const [filter, setFilter] = useState<'all' | ApplicationStatus>('all');

  const filtered = filter === 'all' ? APPLICATIONS : APPLICATIONS.filter(a => a.status === filter);
  const counts = {
    all: APPLICATIONS.length,
    applied: APPLICATIONS.filter(a => a.status === 'applied').length,
    'under-review': APPLICATIONS.filter(a => a.status === 'under-review').length,
    shortlisted: APPLICATIONS.filter(a => a.status === 'shortlisted').length,
    'interview-scheduled': APPLICATIONS.filter(a => a.status === 'interview-scheduled').length,
    rejected: APPLICATIONS.filter(a => a.status === 'rejected').length,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold mb-1">My Applications</h1>
        <p className="text-text-secondary text-sm">{APPLICATIONS.length} applications total</p>
      </div>

      {/* Status Filter */}
      <div className="flex flex-wrap gap-2">
        {[
          { key: 'all', label: 'All' },
          { key: 'applied', label: 'Applied' },
          { key: 'under-review', label: 'Under Review' },
          { key: 'shortlisted', label: 'Shortlisted' },
          { key: 'interview-scheduled', label: 'Interview' },
          { key: 'rejected', label: 'Rejected' },
        ].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setFilter(key as any)}
            className={cn(
              'px-3.5 py-1.5 rounded-xl text-xs font-medium border transition-all',
              filter === key
                ? 'bg-brand-indigo/15 text-brand-indigo border-brand-indigo/30'
                : 'text-text-muted border-border-default hover:text-text-primary hover:border-border-strong'
            )}
          >
            {label} ({counts[key as keyof typeof counts] ?? 0})
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="glass-card p-16 text-center">
          <Briefcase className="w-10 h-10 text-text-muted mx-auto mb-4 opacity-50" />
          <h3 className="text-lg font-semibold mb-2">No applications yet</h3>
          <p className="text-text-muted mb-4">Start applying to jobs to track your progress here.</p>
          <Link href="/candidate/jobs"><Button>Browse Jobs</Button></Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map(app => <ApplicationCard key={app.id} app={app} />)}
        </div>
      )}
    </div>
  );
}
