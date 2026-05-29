'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Search, MapPin, Briefcase, X, SlidersHorizontal,
  BookmarkPlus, ChevronLeft, ChevronRight, ArrowUpRight,
  Clock, Users, CheckSquare, Square
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { JOBS } from '@/lib/data/mock-data';
import { formatSalary, timeAgo, JOB_CATEGORIES } from '@/lib/utils';
import type { JobType, ExperienceLevel } from '@/lib/types';

const JOB_TYPES: { value: JobType; label: string }[] = [
  { value: 'full-time', label: 'Full-time' },
  { value: 'part-time', label: 'Part-time' },
  { value: 'contract', label: 'Contract' },
  { value: 'internship', label: 'Internship' },
  { value: 'remote', label: 'Remote' },
  { value: 'hybrid', label: 'Hybrid' },
];

const EXP_LEVELS: { value: ExperienceLevel; label: string }[] = [
  { value: 'entry', label: 'Entry Level' },
  { value: 'mid', label: 'Mid Level' },
  { value: 'senior', label: 'Senior' },
  { value: 'lead', label: 'Lead' },
];

const SALARY_RANGES = [
  { label: '$0 - $100k', min: 0, max: 100000 },
  { label: '$100k - $150k', min: 100000, max: 150000 },
  { label: '$150k - $200k', min: 150000, max: 200000 },
  { label: '$200k+', min: 200000, max: Infinity },
];

const PER_PAGE = 6;

export default function CandidateJobsPage() {
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [selectedTypes, setSelectedTypes] = useState<JobType[]>([]);
  const [selectedExp, setSelectedExp] = useState<ExperienceLevel[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [salaryRange, setSalaryRange] = useState<any>(null);
  const [savedJobs, setSavedJobs] = useState<Set<string>>(new Set());
  const [page, setPage] = useState(1);

  const toggleType = (t: JobType) => setSelectedTypes(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]);
  const toggleExp = (e: ExperienceLevel) => setSelectedExp(prev => prev.includes(e) ? prev.filter(x => x !== e) : [...prev, e]);
  const toggleSave = (id: string) => setSavedJobs(prev => { const s = new Set(prev); s.has(id) ? s.delete(id) : s.add(id); return s; });

  const filtered = useMemo(() => JOBS.filter(job => {
    const matchSearch = !search || job.title.toLowerCase().includes(search.toLowerCase()) || job.company.name.toLowerCase().includes(search.toLowerCase());
    const matchLocation = !location || job.location.toLowerCase().includes(location.toLowerCase());
    const matchType = selectedTypes.length === 0 || selectedTypes.includes(job.type);
    const matchExp = selectedExp.length === 0 || selectedExp.includes(job.experienceLevel);
    const matchCat = !selectedCategory || job.category === selectedCategory;
    const matchSalary = !salaryRange || (job.salaryMin >= salaryRange.min && job.salaryMax <= salaryRange.max);
    return matchSearch && matchLocation && matchType && matchExp && matchCat && matchSalary;
  }), [search, location, selectedTypes, selectedExp, selectedCategory, salaryRange]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const hasFilters = selectedTypes.length > 0 || selectedExp.length > 0 || selectedCategory || salaryRange;

  const clearFilters = () => { setSelectedTypes([]); setSelectedExp([]); setSelectedCategory(''); setSalaryRange(null); setSearch(''); setLocation(''); setPage(1); };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold mb-1">Browse Jobs</h1>
        <p className="text-text-secondary text-sm">{filtered.length} opportunities available</p>
      </div>

      <div className="glass-card p-2 flex flex-col sm:flex-row gap-2">
        <div className="flex-1 flex items-center gap-3 bg-bg-elevated rounded-xl px-4 py-3">
          <Search className="w-4 h-4 text-text-muted" />
          <input type="text" placeholder="Search jobs, skills, companies..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none" />
          {search && <button onClick={() => setSearch('')}><X className="w-4 h-4 text-text-muted" /></button>}
        </div>
        <div className="flex items-center gap-3 bg-bg-elevated rounded-xl px-4 py-3 sm:w-44">
          <MapPin className="w-4 h-4 text-text-muted" />
          <input type="text" placeholder="Location" value={location} onChange={e => { setLocation(e.target.value); setPage(1); }} className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none" />
        </div>
      </div>

      <div className="flex gap-6">
        <aside className="hidden md:block w-56 flex-shrink-0">
          <div className="glass-card p-4 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold">Filters</h3>
              {hasFilters && <button onClick={clearFilters} className="text-xs text-brand-indigo">Clear</button>}
            </div>
            <div>
              <h4 className="text-xs font-semibold text-text-muted uppercase mb-2">Type</h4>
              <div className="space-y-1">
                {JOB_TYPES.map(t => (
                  <button key={t.value} onClick={() => { toggleType(t.value); setPage(1); }} className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs transition-all ${selectedTypes.includes(t.value) ? 'text-brand-indigo bg-brand-indigo/10' : 'text-text-secondary hover:bg-bg-elevated'}`}>
                    {selectedTypes.includes(t.value) ? <CheckSquare className="w-3.5 h-3.5" /> : <Square className="w-3.5 h-3.5 opacity-50" />}{t.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-text-muted uppercase mb-2">Experience</h4>
              <div className="space-y-1">
                {EXP_LEVELS.map(e => (
                  <button key={e.value} onClick={() => { toggleExp(e.value); setPage(1); }} className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs transition-all ${selectedExp.includes(e.value) ? 'text-brand-indigo bg-brand-indigo/10' : 'text-text-secondary hover:bg-bg-elevated'}`}>
                    {selectedExp.includes(e.value) ? <CheckSquare className="w-3.5 h-3.5" /> : <Square className="w-3.5 h-3.5 opacity-50" />}{e.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-text-muted uppercase mb-2">Salary</h4>
              <div className="space-y-1">
                {SALARY_RANGES.map(r => (
                  <button key={r.label} onClick={() => { setSalaryRange((salaryRange as any)?.label === r.label ? null : { ...r } as any); setPage(1); }} className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs transition-all ${(salaryRange as any)?.label === r.label ? 'text-brand-indigo bg-brand-indigo/10' : 'text-text-secondary hover:bg-bg-elevated'}`}>
                    {(salaryRange as any)?.label === r.label ? <CheckSquare className="w-3.5 h-3.5" /> : <Square className="w-3.5 h-3.5 opacity-50" />}{r.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        <div className="flex-1 min-w-0 space-y-4">
          {paginated.map(job => (
            <div key={job.id} className="glass-card-hover p-5 group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-bg-elevated border border-border-default overflow-hidden flex-shrink-0">
                  <Image src={job.company.logo} alt={job.company.name} width={48} height={48} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Link href={`/jobs/${job.id}`}>
                        <h3 className="font-semibold text-text-primary group-hover:text-brand-indigo transition-colors">{job.title}</h3>
                      </Link>
                      <p className="text-sm text-text-muted">{job.company.name} · {job.location}</p>
                    </div>
                    <button onClick={() => toggleSave(job.id)} className={`p-1.5 rounded-lg transition-all flex-shrink-0 ${savedJobs.has(job.id) ? 'text-brand-indigo bg-brand-indigo/10' : 'text-text-muted hover:text-text-primary hover:bg-bg-elevated'}`}>
                      <BookmarkPlus className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {job.skills.slice(0, 5).map(s => <span key={s} className="px-2 py-0.5 text-xs rounded-full bg-bg-overlay text-text-muted border border-border-subtle">{s}</span>)}
                  </div>
                  <div className="flex items-center justify-between mt-3 pt-2 border-t border-border-subtle">
                    <div className="flex gap-3 text-xs text-text-muted">
                      <span>${formatSalary(job.salaryMin, job.salaryMax)}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{timeAgo(job.postedAt)}</span>
                    </div>
                    <Link href={`/jobs/${job.id}`}><Button size="sm">Apply <ArrowUpRight className="w-3 h-3" /></Button></Link>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {paginated.length === 0 && (
            <div className="glass-card p-12 text-center">
              <Search className="w-10 h-10 text-text-muted mx-auto mb-3 opacity-50" />
              <h3 className="font-semibold mb-2">No jobs found</h3>
              <p className="text-sm text-text-muted mb-4">Try adjusting your filters</p>
              <Button variant="secondary" onClick={clearFilters}>Clear filters</Button>
            </div>
          )}

          {totalPages > 1 && (
            <div className="flex justify-center gap-2 pt-4">
              <Button variant="secondary" size="sm" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}><ChevronLeft className="w-4 h-4" /></Button>
              {[...Array(totalPages)].map((_, i) => (
                <button key={i} onClick={() => setPage(i + 1)} className={`w-9 h-9 rounded-xl text-sm font-medium transition-all ${page === i + 1 ? 'bg-gradient-brand text-white' : 'text-text-secondary hover:bg-bg-elevated border border-border-default'}`}>{i + 1}</button>
              ))}
              <Button variant="secondary" size="sm" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}><ChevronRight className="w-4 h-4" /></Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
