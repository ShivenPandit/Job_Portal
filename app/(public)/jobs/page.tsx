'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Search, MapPin, Briefcase, Filter, X, SlidersHorizontal,
  Star, BookmarkPlus, ChevronLeft, ChevronRight, ArrowUpRight,
  Clock, Users, Zap, CheckSquare, Square
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { JOBS } from '@/lib/data/mock-data';
import { formatSalary, timeAgo, JOB_CATEGORIES, LOCATIONS } from '@/lib/utils';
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
  { value: 'executive', label: 'Executive' },
];

const SALARY_RANGES = [
  { label: '$0 - $60k', min: 0, max: 60000 },
  { label: '$60k - $100k', min: 60000, max: 100000 },
  { label: '$100k - $150k', min: 100000, max: 150000 },
  { label: '$150k - $200k', min: 150000, max: 200000 },
  { label: '$200k+', min: 200000, max: Infinity },
];

export default function BrowseJobsPage() {
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [selectedTypes, setSelectedTypes] = useState<JobType[]>([]);
  const [selectedExp, setSelectedExp] = useState<ExperienceLevel[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [salaryRange, setSalaryRange] = useState<{ min: number; max: number } | null>(null);
  const [savedJobs, setSavedJobs] = useState<Set<string>>(new Set());
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [page, setPage] = useState(1);
  const PER_PAGE = 6;

  const toggleType = (t: JobType) =>
    setSelectedTypes(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]);
  const toggleExp = (e: ExperienceLevel) =>
    setSelectedExp(prev => prev.includes(e) ? prev.filter(x => x !== e) : [...prev, e]);
  const toggleSave = (id: string) =>
    setSavedJobs(prev => { const s = new Set(prev); s.has(id) ? s.delete(id) : s.add(id); return s; });

  const filtered = useMemo(() => {
    return JOBS.filter(job => {
      const matchSearch = !search ||
        job.title.toLowerCase().includes(search.toLowerCase()) ||
        job.company.name.toLowerCase().includes(search.toLowerCase()) ||
        job.skills.some(s => s.toLowerCase().includes(search.toLowerCase()));
      const matchLocation = !location ||
        job.location.toLowerCase().includes(location.toLowerCase());
      const matchType = selectedTypes.length === 0 || selectedTypes.includes(job.type);
      const matchExp = selectedExp.length === 0 || selectedExp.includes(job.experienceLevel);
      const matchCat = !selectedCategory || job.category === selectedCategory;
      const matchSalary = !salaryRange ||
        (job.salaryMin >= salaryRange.min && job.salaryMax <= salaryRange.max);
      return matchSearch && matchLocation && matchType && matchExp && matchCat && matchSalary;
    });
  }, [search, location, selectedTypes, selectedExp, selectedCategory, salaryRange]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const clearFilters = () => {
    setSelectedTypes([]);
    setSelectedExp([]);
    setSelectedCategory('');
    setSalaryRange(null);
    setSearch('');
    setLocation('');
    setPage(1);
  };

  const hasFilters = selectedTypes.length > 0 || selectedExp.length > 0 || selectedCategory || salaryRange;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold mb-2">Browse Jobs</h1>
        <p className="text-text-secondary">{filtered.length} opportunities available</p>
      </div>

      {/* Search bar */}
      <div className="glass-card p-2 flex flex-col sm:flex-row gap-2 mb-6">
        <div className="flex-1 flex items-center gap-3 bg-bg-elevated rounded-xl px-4 py-3">
          <Search className="w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search jobs, skills, companies..."
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
            className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none"
          />
          {search && <button onClick={() => setSearch('')}><X className="w-4 h-4 text-text-muted hover:text-text-primary" /></button>}
        </div>
        <div className="flex items-center gap-3 bg-bg-elevated rounded-xl px-4 py-3 sm:w-48">
          <MapPin className="w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={e => { setLocation(e.target.value); setPage(1); }}
            className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none"
          />
        </div>
        <Button
          variant="secondary"
          onClick={() => setFiltersOpen(!filtersOpen)}
          className="sm:hidden flex items-center gap-2"
        >
          <SlidersHorizontal className="w-4 h-4" />
          Filters
          {hasFilters && <span className="w-2 h-2 rounded-full bg-brand-indigo" />}
        </Button>
      </div>

      <div className="flex gap-6">
        {/* Sidebar Filters — Desktop */}
        <aside className="hidden sm:block w-64 flex-shrink-0 space-y-6">
          <div className="glass-card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-text-primary">Filters</h3>
              {hasFilters && (
                <button onClick={clearFilters} className="text-xs text-brand-indigo hover:text-brand-violet transition-colors">
                  Clear all
                </button>
              )}
            </div>

            {/* Category */}
            <div className="mb-5">
              <h4 className="text-xs font-semibold text-text-muted uppercase tracking-wide mb-3">Category</h4>
              <div className="space-y-1.5">
                {JOB_CATEGORIES.slice(0, 8).map(cat => (
                  <button
                    key={cat}
                    onClick={() => { setSelectedCategory(selectedCategory === cat ? '' : cat); setPage(1); }}
                    className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-sm transition-all ${
                      selectedCategory === cat
                        ? 'text-brand-indigo bg-brand-indigo/10'
                        : 'text-text-secondary hover:text-text-primary hover:bg-bg-elevated'
                    }`}
                  >
                    {selectedCategory === cat ? <CheckSquare className="w-4 h-4 flex-shrink-0" /> : <Square className="w-4 h-4 flex-shrink-0 opacity-50" />}
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Job Type */}
            <div className="mb-5">
              <h4 className="text-xs font-semibold text-text-muted uppercase tracking-wide mb-3">Job Type</h4>
              <div className="space-y-1.5">
                {JOB_TYPES.map(t => (
                  <button
                    key={t.value}
                    onClick={() => { toggleType(t.value); setPage(1); }}
                    className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-sm transition-all ${
                      selectedTypes.includes(t.value)
                        ? 'text-brand-indigo bg-brand-indigo/10'
                        : 'text-text-secondary hover:text-text-primary hover:bg-bg-elevated'
                    }`}
                  >
                    {selectedTypes.includes(t.value) ? <CheckSquare className="w-4 h-4" /> : <Square className="w-4 h-4 opacity-50" />}
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div className="mb-5">
              <h4 className="text-xs font-semibold text-text-muted uppercase tracking-wide mb-3">Experience Level</h4>
              <div className="space-y-1.5">
                {EXP_LEVELS.map(e => (
                  <button
                    key={e.value}
                    onClick={() => { toggleExp(e.value); setPage(1); }}
                    className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-sm transition-all ${
                      selectedExp.includes(e.value)
                        ? 'text-brand-indigo bg-brand-indigo/10'
                        : 'text-text-secondary hover:text-text-primary hover:bg-bg-elevated'
                    }`}
                  >
                    {selectedExp.includes(e.value) ? <CheckSquare className="w-4 h-4" /> : <Square className="w-4 h-4 opacity-50" />}
                    {e.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Salary */}
            <div>
              <h4 className="text-xs font-semibold text-text-muted uppercase tracking-wide mb-3">Salary Range</h4>
              <div className="space-y-1.5">
                {SALARY_RANGES.map(r => (
                  <button
                    key={r.label}
                    onClick={() => { setSalaryRange((salaryRange as any)?.label === r.label ? null : { min: r.min, max: r.max, label: r.label } as any); setPage(1); }}
                    className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-sm transition-all ${
                      (salaryRange as any)?.label === r.label
                        ? 'text-brand-indigo bg-brand-indigo/10'
                        : 'text-text-secondary hover:text-text-primary hover:bg-bg-elevated'
                    }`}
                  >
                    {(salaryRange as any)?.label === r.label ? <CheckSquare className="w-4 h-4" /> : <Square className="w-4 h-4 opacity-50" />}
                    {r.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Job Cards */}
        <div className="flex-1 min-w-0">
          {paginated.length === 0 ? (
            <div className="glass-card p-16 text-center">
              <Search className="w-12 h-12 text-text-muted mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-semibold text-text-primary mb-2">No jobs found</h3>
              <p className="text-text-muted mb-4">Try adjusting your search or filters</p>
              <Button variant="secondary" onClick={clearFilters}>Clear filters</Button>
            </div>
          ) : (
            <div className="space-y-4">
              {paginated.map((job) => (
                <div key={job.id} className="glass-card-hover p-5 group">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-bg-elevated border border-border-default flex items-center justify-center overflow-hidden flex-shrink-0">
                      <Image src={job.company.logo} alt={job.company.name} width={48} height={48} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <Link href={`/jobs/${job.id}`}>
                            <h3 className="font-semibold text-text-primary group-hover:text-brand-indigo transition-colors">
                              {job.title}
                            </h3>
                          </Link>
                          <p className="text-sm text-text-muted mt-0.5">{job.company.name} · {job.location}</p>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <button
                            onClick={() => toggleSave(job.id)}
                            className={`p-1.5 rounded-lg transition-all ${
                              savedJobs.has(job.id)
                                ? 'text-brand-indigo bg-brand-indigo/10'
                                : 'text-text-muted hover:text-text-primary hover:bg-bg-elevated'
                            }`}
                          >
                            <BookmarkPlus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mt-3">
                        {job.urgent && <Badge variant="error" size="sm" dot>Urgent</Badge>}
                        {job.remote && <Badge variant="success" size="sm">Remote OK</Badge>}
                        <Badge variant="ghost" size="sm">{job.type}</Badge>
                        <Badge variant="ghost" size="sm">{job.experienceLevel}</Badge>
                      </div>

                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {job.skills.slice(0, 5).map(skill => (
                          <span key={skill} className="px-2 py-0.5 text-xs rounded-full bg-bg-overlay text-text-muted border border-border-subtle">
                            {skill}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 mt-4 pt-3 border-t border-border-subtle">
                        <div className="flex items-center gap-4 text-xs text-text-muted">
                          <span className="flex items-center gap-1.5">
                            <Briefcase className="w-3 h-3" />
                            ${formatSalary(job.salaryMin, job.salaryMax)}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Clock className="w-3 h-3" />
                            {timeAgo(job.postedAt)}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Users className="w-3 h-3" />
                            {job.applicants} applicants
                          </span>
                        </div>
                        <Link href={`/jobs/${job.id}`}>
                          <Button size="sm" className="group/btn">
                            Apply Now
                            <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-8">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={`w-9 h-9 rounded-xl text-sm font-medium transition-all ${
                    page === i + 1
                      ? 'bg-gradient-brand text-white'
                      : 'text-text-secondary hover:text-text-primary hover:bg-bg-elevated border border-border-default'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
