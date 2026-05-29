'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Search, Filter, Clock, ArrowRight, MoreHorizontal,
  UserCheck, UserX, MessageSquare, ChevronRight
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { APPLICATIONS } from '@/lib/data/mock-data';
import { timeAgo, formatSalary } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import type { Application, PipelineStage } from '@/lib/types';

const COLUMNS: { stage: PipelineStage; label: string; color: string; badgeVariant: any }[] = [
  { stage: 'applied', label: 'Applied', color: '#60608A', badgeVariant: 'ghost' },
  { stage: 'screening', label: 'Screening', color: '#F59E0B', badgeVariant: 'warning' },
  { stage: 'shortlisted', label: 'Shortlisted', color: '#6366F1', badgeVariant: 'primary' },
  { stage: 'interview', label: 'Interview', color: '#8B5CF6', badgeVariant: 'violet' },
  { stage: 'offer', label: 'Offer', color: '#3B82F6', badgeVariant: 'blue' },
  { stage: 'hired', label: 'Hired', color: '#10B981', badgeVariant: 'success' },
];

// Add all applications to pipeline with varied stages
const PIPELINE_APPS: (Application & { kanbanStage: PipelineStage })[] = [
  { ...APPLICATIONS[0], kanbanStage: 'interview' },
  { ...APPLICATIONS[1], kanbanStage: 'shortlisted' },
  { ...APPLICATIONS[2], kanbanStage: 'applied' },
  { ...APPLICATIONS[3], kanbanStage: 'screening' },
  // Add some extra mock cards
  { ...APPLICATIONS[0], id: 'extra-1', kanbanStage: 'offer', job: { ...APPLICATIONS[0].job, title: 'Product Engineer' } },
  { ...APPLICATIONS[1], id: 'extra-2', kanbanStage: 'hired', job: { ...APPLICATIONS[1].job, title: 'Design Lead' } },
  { ...APPLICATIONS[2], id: 'extra-3', kanbanStage: 'screening', job: { ...APPLICATIONS[2].job, title: 'Backend Engineer' } },
];

function KanbanCard({ app, onMove }: { app: Application & { kanbanStage: PipelineStage }; onMove: (id: string, stage: PipelineStage) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="glass-card p-4 group hover:border-border-strong transition-all cursor-grab active:cursor-grabbing">
      <div className="flex items-start gap-2.5 mb-3">
        <Image src={app.candidate.avatar} alt={app.candidate.firstName} width={32} height={32} className="rounded-lg flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <Link href={`/recruiter/candidates/${app.candidate.id}`}>
            <p className="text-xs font-semibold text-text-primary hover:text-brand-indigo transition-colors truncate">
              {app.candidate.firstName} {app.candidate.lastName}
            </p>
          </Link>
          <p className="text-[10px] text-text-muted truncate">{app.job.title}</p>
        </div>
        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="w-6 h-6 rounded-md flex items-center justify-center text-text-muted hover:text-text-primary hover:bg-bg-elevated opacity-0 group-hover:opacity-100 transition-all"
          >
            <MoreHorizontal className="w-3.5 h-3.5" />
          </button>
          {menuOpen && (
            <div className="absolute right-0 top-full mt-1 w-36 glass-card p-1.5 shadow-glass z-10">
              <button
                onClick={() => { toast.success(`Shortlisted ${app.candidate.firstName}`); setMenuOpen(false); }}
                className="w-full flex items-center gap-2 px-2.5 py-1.5 text-xs text-text-secondary hover:text-success hover:bg-success/10 rounded-lg transition-all"
              >
                <UserCheck className="w-3 h-3" />Shortlist
              </button>
              <button
                onClick={() => { toast.error(`Rejected ${app.candidate.firstName}`); setMenuOpen(false); }}
                className="w-full flex items-center gap-2 px-2.5 py-1.5 text-xs text-text-secondary hover:text-error hover:bg-error/10 rounded-lg transition-all"
              >
                <UserX className="w-3 h-3" />Reject
              </button>
              <Link href={`/recruiter/candidates/${app.candidate.id}`} onClick={() => setMenuOpen(false)}>
                <button className="w-full flex items-center gap-2 px-2.5 py-1.5 text-xs text-text-secondary hover:text-text-primary hover:bg-bg-elevated rounded-lg transition-all">
                  <ChevronRight className="w-3 h-3" />View Profile
                </button>
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-1 mb-3">
        {app.candidate.skills.slice(0, 2).map(s => (
          <span key={s} className="px-1.5 py-0.5 text-[10px] rounded-full bg-bg-overlay text-text-muted border border-border-subtle">{s}</span>
        ))}
      </div>

      <div className="flex items-center justify-between text-[10px] text-text-muted">
        <span className="flex items-center gap-1"><Clock className="w-2.5 h-2.5" />{timeAgo(app.appliedAt)}</span>
        <select
          value={app.kanbanStage}
          onChange={e => onMove(app.id, e.target.value as PipelineStage)}
          className="text-[10px] bg-transparent border-none outline-none text-brand-indigo cursor-pointer"
          onClick={e => e.stopPropagation()}
        >
          {COLUMNS.map(c => <option key={c.stage} value={c.stage} className="bg-bg-elevated text-text-primary">{c.label}</option>)}
        </select>
      </div>
    </div>
  );
}

export default function RecruiterApplicationsPage() {
  const [apps, setApps] = useState(PIPELINE_APPS);
  const [search, setSearch] = useState('');

  const moveApp = (id: string, newStage: PipelineStage) => {
    setApps(prev => prev.map(a => a.id === id ? { ...a, kanbanStage: newStage } : a));
    toast.success(`Candidate moved to ${COLUMNS.find(c => c.stage === newStage)?.label}`);
  };

  const filtered = apps.filter(a =>
    !search || `${a.candidate.firstName} ${a.candidate.lastName} ${a.job.title}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold mb-1">Application Pipeline</h1>
          <p className="text-text-secondary text-sm">{apps.length} total candidates</p>
        </div>
      </div>

      {/* Search */}
      <div className="glass-card p-2 max-w-sm">
        <div className="flex items-center gap-3 bg-bg-elevated rounded-xl px-4 py-2.5">
          <Search className="w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search candidates..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none"
          />
        </div>
      </div>

      {/* Kanban Board */}
      <div className="overflow-x-auto pb-4">
        <div className="flex gap-4 min-w-max">
          {COLUMNS.map(col => {
            const colApps = filtered.filter(a => a.kanbanStage === col.stage);
            return (
              <div key={col.stage} className="w-56 flex-shrink-0">
                {/* Column Header */}
                <div className="flex items-center justify-between mb-3 px-1">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: col.color }} />
                    <span className="text-xs font-semibold text-text-primary">{col.label}</span>
                  </div>
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-bg-elevated text-text-muted">
                    {colApps.length}
                  </span>
                </div>

                {/* Cards */}
                <div className="space-y-3 min-h-24 p-1 rounded-xl border border-dashed border-border-subtle bg-bg-surface/30">
                  {colApps.map(app => (
                    <KanbanCard key={app.id} app={app} onMove={moveApp} />
                  ))}
                  {colApps.length === 0 && (
                    <div className="flex items-center justify-center h-20 text-xs text-text-muted opacity-50">
                      No candidates
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
