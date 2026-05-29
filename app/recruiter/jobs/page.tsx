'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Plus, Search, Edit2, Trash2, Copy, EyeOff, Eye, Users,
  MapPin, Clock, MoreHorizontal, Briefcase, AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { JOBS } from '@/lib/data/mock-data';
import { timeAgo, formatSalary } from '@/lib/utils';
import { toast } from 'sonner';

export default function RecruiterJobsPage() {
  const [search, setSearch] = useState('');
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const filtered = JOBS.filter(j =>
    !search || j.title.toLowerCase().includes(search.toLowerCase())
  ).slice(0, 8);

  const handleAction = (action: string, jobTitle: string) => {
    toast.success(`${action}: "${jobTitle}"`);
    setOpenMenu(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold mb-1">Job Management</h1>
          <p className="text-text-secondary text-sm">{JOBS.length} total positions</p>
        </div>
        <Link href="/recruiter/jobs/create">
          <Button><Plus className="w-4 h-4" />Post New Job</Button>
        </Link>
      </div>

      {/* Search */}
      <div className="glass-card p-2">
        <div className="flex items-center gap-3 bg-bg-elevated rounded-xl px-4 py-3">
          <Search className="w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search jobs..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none"
          />
        </div>
      </div>

      {/* Jobs Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border-subtle">
                <th className="text-left px-5 py-3 text-xs font-semibold text-text-muted uppercase tracking-wide">Position</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-text-muted uppercase tracking-wide hidden sm:table-cell">Type</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-text-muted uppercase tracking-wide hidden md:table-cell">Applicants</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-text-muted uppercase tracking-wide hidden md:table-cell">Posted</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-text-muted uppercase tracking-wide">Status</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {filtered.map(job => (
                <tr key={job.id} className="hover:bg-bg-elevated/50 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-bg-elevated border border-border-default overflow-hidden flex-shrink-0">
                        <Image src={job.company.logo} alt={job.company.name} width={36} height={36} />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-text-primary">{job.title}</p>
                        <p className="text-xs text-text-muted flex items-center gap-1">
                          <MapPin className="w-3 h-3" />{job.location}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 hidden sm:table-cell">
                    <Badge variant="ghost" size="sm">{job.type}</Badge>
                  </td>
                  <td className="px-5 py-4 hidden md:table-cell">
                    <div className="flex items-center gap-1.5 text-sm text-text-secondary">
                      <Users className="w-3.5 h-3.5 text-text-muted" />
                      {job.applicants}
                    </div>
                  </td>
                  <td className="px-5 py-4 hidden md:table-cell">
                    <span className="text-sm text-text-muted">{timeAgo(job.postedAt)}</span>
                  </td>
                  <td className="px-5 py-4">
                    <Badge variant={job.featured ? 'success' : 'ghost'} size="sm" dot>
                      {job.featured ? 'Active' : 'Draft'}
                    </Badge>
                  </td>
                  <td className="px-5 py-4">
                    <div className="relative">
                      <button
                        onClick={() => setOpenMenu(openMenu === job.id ? null : job.id)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-text-muted hover:text-text-primary hover:bg-bg-elevated transition-all"
                      >
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                      {openMenu === job.id && (
                        <div className="absolute right-0 top-full mt-1 w-44 glass-card p-1.5 shadow-glass z-10">
                          <Link href={`/recruiter/jobs/${job.id}/edit`}>
                            <button className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-text-secondary hover:text-text-primary hover:bg-bg-elevated rounded-lg transition-all">
                              <Edit2 className="w-3.5 h-3.5" />Edit Job
                            </button>
                          </Link>
                          <button onClick={() => handleAction('Duplicated', job.title)} className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-text-secondary hover:text-text-primary hover:bg-bg-elevated rounded-lg transition-all">
                            <Copy className="w-3.5 h-3.5" />Duplicate
                          </button>
                          <button onClick={() => handleAction('Closed', job.title)} className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-text-secondary hover:text-text-primary hover:bg-bg-elevated rounded-lg transition-all">
                            <EyeOff className="w-3.5 h-3.5" />Close Job
                          </button>
                          <div className="my-1 h-px bg-border-subtle" />
                          <button onClick={() => handleAction('Deleted', job.title)} className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-error hover:bg-error/10 rounded-lg transition-all">
                            <Trash2 className="w-3.5 h-3.5" />Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="p-12 text-center">
            <Briefcase className="w-10 h-10 text-text-muted mx-auto mb-3 opacity-50" />
            <p className="text-sm text-text-muted">No jobs found</p>
          </div>
        )}
      </div>
    </div>
  );
}
